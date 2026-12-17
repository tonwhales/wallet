import contextlib
import io
from pathlib import Path
import struct
import tempfile
import unittest
import warnings
import zipfile

from check_android_page_size import PAGE_SIZE, main, verify_artifact


ARM64 = "lib/arm64-v8a/libwallet.so"
X86_64 = "lib/x86_64/libwallet.so"


def load_segment(*, offset=0, address=0, alignment=PAGE_SIZE, file_size=32, memory_size=32):
    return (1, 5, offset, address, address, file_size, memory_size, alignment)


def elf(*segments, machine=183, table_size=56):
    ident = b"\x7fELF\x02\x01\x01".ljust(16, b"\x00")
    header = struct.pack("<16sHHIQQQIHHHHHH", ident, 3, machine, 1, 0, 64, 0, 0, 64, table_size, len(segments), 0, 0, 0)
    return header + b"".join(struct.pack("<IIQQQQQQ", *segment) for segment in segments)


class CheckPageSizeTest(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.addCleanup(self.directory.cleanup)
        self.path = Path(self.directory.name)

    def archive(self, name, libraries, *, markers=True):
        path = self.path / name
        with zipfile.ZipFile(path, "w") as archive:
            if markers:
                if path.suffix == ".aab":
                    archive.writestr("BundleConfig.pb", b"fixture")
                    archive.writestr("base/manifest/AndroidManifest.xml", b"fixture")
                else:
                    archive.writestr("AndroidManifest.xml", b"fixture")
            for name, data, compression, aligned in libraries:
                entry = zipfile.ZipInfo(name)
                entry.compress_type = compression
                if aligned:
                    # The size of a ZIP local header includes the filename and extra fields.
                    offset = archive.fp.tell() + 30 + len(name.encode("ascii"))
                    padding = (-(offset + 4)) % PAGE_SIZE
                    entry.extra = struct.pack("<HH", 0xCAFE, padding) + bytes(padding)
                archive.writestr(entry, data)
        return path

    def test_accepts_apk_with_16_kb_and_larger_alignments(self):
        apk = self.archive("good.apk", [
            (ARM64, elf(load_segment(), load_segment(offset=1, address=65537, alignment=65536)), zipfile.ZIP_STORED, True),
            (X86_64, elf(load_segment(), machine=62), zipfile.ZIP_DEFLATED, False),
        ])
        counts, errors = verify_artifact(apk)
        self.assertEqual(counts, {"arm64-v8a": 1, "x86_64": 1})
        self.assertFalse(errors)

    def test_accepts_aab_module_with_no_zip_alignment(self):
        aab = self.archive("good.aab", [
            ("feature/" + ARM64, elf(load_segment()), zipfile.ZIP_STORED, False)
        ])
        counts, errors = verify_artifact(aab)
        self.assertEqual(counts, {"arm64-v8a": 1})
        self.assertFalse(errors)

    def test_rejects_small_alignment_in_the_second_segment_of_x86_64(self):
        apk = self.archive("bad.apk", [
            (ARM64, elf(load_segment()), zipfile.ZIP_DEFLATED, False),
            (X86_64, elf(load_segment(), load_segment(alignment=4096), machine=62), zipfile.ZIP_DEFLATED, False),
        ])
        _, errors = verify_artifact(apk)
        self.assertEqual(len(errors), 1)
        self.assertIn(f"{X86_64}: PT_LOAD 1 alignment 0x1000", errors[0])

    def test_rejects_incongruent_offsets(self):
        apk = self.archive("bad.apk", [
            (ARM64, elf(load_segment(offset=1, address=PAGE_SIZE)), zipfile.ZIP_DEFLATED, False)
        ])
        _, errors = verify_artifact(apk)
        self.assertTrue(any("incongruent" in error for error in errors))

    def test_rejects_unaligned_stored_zip_library_even_when_elf_is_aligned(self):
        apk = self.archive("bad.apk", [
            (ARM64, elf(load_segment()), zipfile.ZIP_STORED, False)
        ])
        _, errors = verify_artifact(apk)
        self.assertEqual(len(errors), 1)
        self.assertIn("unaligned ZIP offset", errors[0])

    def test_rejects_unaligned_stored_32_bit_library(self):
        apk = self.archive("bad.apk", [
            (ARM64, elf(load_segment()), zipfile.ZIP_DEFLATED, False),
            ("lib/x86/libexample.so", b"32-bit fixture", zipfile.ZIP_STORED, False),
        ])
        _, errors = verify_artifact(apk)
        self.assertEqual(len(errors), 1)
        self.assertIn("lib/x86/libexample.so: uncompressed library starts at unaligned ZIP offset", errors[0])

    def test_rejects_apks_without_arm64(self):
        for libraries in [[], [(X86_64, elf(load_segment(), machine=62), zipfile.ZIP_DEFLATED, False)]]:
            with self.subTest(libraries=len(libraries)):
                _, errors = verify_artifact(self.archive("missing.apk", libraries))
                self.assertIn("missing ARM64 native libraries", errors)

    def test_rejects_invalid_elfs(self):
        cases = [
            ("header", b"wrong"),
            ("ABI", elf(load_segment(), machine=62)),
            ("program header table", elf(load_segment(), table_size=1)),
            ("program header table", elf(load_segment())[:-1]),
            ("power of two", elf(load_segment(alignment=3 * PAGE_SIZE))),
            ("fit", elf(load_segment(file_size=200, memory_size=200))),
            ("fit", elf(load_segment(file_size=10, memory_size=9))),
            ("no file-backed", elf((4, 0, 0, 0, 0, 0, 0, 1))),
        ]
        for diagnostic, binary in cases:
            with self.subTest(diagnostic=diagnostic):
                apk = self.archive("malformed.apk", [(ARM64, binary, zipfile.ZIP_DEFLATED, False)])
                _, errors = verify_artifact(apk)
                self.assertEqual(len(errors), 1)
                self.assertIn(diagnostic, errors[0])

    def test_fails_when_archive_marker_is_missing(self):
        apk = self.archive("missing.apk", [(ARM64, elf(load_segment()), zipfile.ZIP_DEFLATED, False)], markers=False)
        _, errors = verify_artifact(apk)
        self.assertIn("missing or empty AndroidManifest.xml", errors)

    def test_rejects_duplicate_zip_members(self):
        library = (ARM64, elf(load_segment()), zipfile.ZIP_DEFLATED, False)
        with warnings.catch_warnings():
            warnings.simplefilter("ignore", UserWarning)
            apk = self.archive("duplicate.apk", [library, library])
        with self.assertRaisesRegex(ValueError, "duplicate archive member names"):
            verify_artifact(apk)

    def test_rejects_corruption_beyond_native_headers(self):
        apk = self.archive("corrupt.apk", [(ARM64, elf(load_segment()), zipfile.ZIP_DEFLATED, False)])
        with zipfile.ZipFile(apk, "a") as archive:
            asset_data = b"original CRC data"
            archive.writestr("assets/example", asset_data)
        payload = apk.read_bytes()
        apk.write_bytes(payload.replace(asset_data, b"corrupted CRCdata", 1))
        _, errors = verify_artifact(apk)
        self.assertEqual(errors, ["assets/example: corrupt ZIP member"])

    def test_command_checks_every_artifact_and_fails_for_invalid_files(self):
        bad = self.path / "bad.apk"
        bad.write_bytes(b"not a zip file")
        unsupported = self.path / "wrong.zip"
        missing = self.path / "missing.aab"
        good = self.archive("good.apk", [
            (ARM64, elf(load_segment()), zipfile.ZIP_DEFLATED, False)
        ])
        stdout, stderr = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(stdout), contextlib.redirect_stderr(stderr):
            status = main([str(path) for path in [bad, unsupported, missing, good]])
        self.assertEqual(status, 1)
        for path in (bad, unsupported, missing):
            self.assertIn(str(path), stderr.getvalue())
        self.assertIn(str(good), stdout.getvalue())
        with contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(main([str(good)]), 0)


if __name__ == "__main__":
    unittest.main()

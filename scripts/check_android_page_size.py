#!/usr/bin/env python3
"""Verify 16 KB ELF alignment in Android APKs and AABs, and ZIP alignment in APKs."""

import argparse
from collections import Counter
from pathlib import Path
import struct
import sys
import zipfile
import zlib


PAGE_SIZE = 16 * 1024
ELF_HEADER = struct.Struct("<16sHHIQQQIHHHHHH")
PROGRAM_HEADER = struct.Struct("<IIQQQQQQ")
LOCAL_HEADER = struct.Struct("<4s22xHH")
ABI_MACHINES = {"arm64-v8a": 183, "x86_64": 62, "riscv64": 243}
ABI_32BIT = {"armeabi", "armeabi-v7a", "mips", "x86"}
ARTIFACT_MARKERS = {
    ".apk": ("AndroidManifest.xml",),
    ".aab": ("BundleConfig.pb", "base/manifest/AndroidManifest.xml"),
}
ARCHIVE_ERRORS = (OSError, EOFError, ValueError, RuntimeError, zipfile.BadZipFile, struct.error, zlib.error)


def verify_elf(library, size, expected_machine):
    header = library.read(ELF_HEADER.size)
    if len(header) != ELF_HEADER.size or header[:7] != b"\x7fELF\x02\x01\x01":
        raise ValueError("expected a complete little-endian ELF64 header")
    _, kind, machine, version, _, offset, _, _, header_size, stride, count, *_ = ELF_HEADER.unpack(header)
    if kind != 3 or machine != expected_machine or version != 1:
        raise ValueError("invalid ELF shared-object type, ABI or version")
    if (header_size != ELF_HEADER.size or offset < header_size or stride != PROGRAM_HEADER.size
            or not 0 < count < 0xFFFF or offset + stride * count > size):
        raise ValueError("invalid ELF program header table")

    library.seek(offset)
    has_loadable_data = False
    for index in range(count):
        header = library.read(stride)
        if len(header) != stride:
            raise ValueError("truncated ELF program header table")
        kind, _, file_offset, address, _, file_size, memory_size, alignment = PROGRAM_HEADER.unpack(header)
        if kind != 1:  # PT_LOAD
            continue
        if alignment < PAGE_SIZE or alignment & (alignment - 1):
            raise ValueError(f"PT_LOAD {index} alignment 0x{alignment:x} is not a power of two at least 0x4000")
        if (address - file_offset) % alignment:
            raise ValueError(f"PT_LOAD {index} has incongruent virtual address and file offset")
        if file_size > memory_size or file_offset + file_size > size:
            raise ValueError(f"PT_LOAD {index} does not fit in the ELF file or memory image")
        has_loadable_data |= file_size > 0

    if not has_loadable_data:
        raise ValueError("ELF has no file-backed PT_LOAD segment")


def native_abi(name, suffix):
    parts = name.split("/")
    if suffix == ".aab":
        if len(parts) != 4 or not parts[0]:
            return None
        parts = parts[1:]
    if len(parts) == 3 and parts[0] == "lib" and parts[2].endswith(".so"):
        return parts[1]
    return None


def verify_zip_offset(file, entry):
    file.seek(entry.header_offset)
    header = file.read(LOCAL_HEADER.size)
    if len(header) != LOCAL_HEADER.size or header[:4] != b"PK\x03\x04":
        raise ValueError("invalid ZIP local file header")
    _, name_size, extra_size = LOCAL_HEADER.unpack(header)
    offset = entry.header_offset + LOCAL_HEADER.size + name_size + extra_size
    if offset % PAGE_SIZE:
        raise ValueError(f"uncompressed library starts at unaligned ZIP offset 0x{offset:x}")


def verify_artifact(path):
    suffix = path.suffix.lower()
    if suffix not in ARTIFACT_MARKERS:
        raise ValueError("expected an APK or AAB file")

    counts = Counter()
    errors = []
    with path.open("rb") as file, zipfile.ZipFile(file) as archive:
        entries = archive.infolist()
        names = {entry.filename for entry in entries}
        if len(names) != len(entries):
            raise ValueError("duplicate archive member names")
        for marker in ARTIFACT_MARKERS[suffix]:
            if marker not in names or not archive.getinfo(marker).file_size:
                errors.append(f"missing or empty {marker}")

        for entry in entries:
            abi = native_abi(entry.filename, suffix)
            if abi is not None and abi not in ABI_32BIT:
                try:
                    if abi not in ABI_MACHINES:
                        raise ValueError(f"unknown native ABI {abi!r}")
                    counts[abi] += 1
                    with archive.open(entry) as library:
                        verify_elf(library, entry.file_size, ABI_MACHINES[abi])
                except ARCHIVE_ERRORS as error:
                    errors.append(f"{entry.filename}: {error}")
            if suffix == ".apk" and entry.filename.endswith(".so") and entry.compress_type == zipfile.ZIP_STORED:
                try:
                    verify_zip_offset(file, entry)
                except ARCHIVE_ERRORS as error:
                    errors.append(f"{entry.filename}: {error}")

        if not counts["arm64-v8a"]:
            errors.append("missing ARM64 native libraries")
        # The ELF checks read only the headers. Check CRCs and the full archive on success.
        if not errors:
            invalid_member = archive.testzip()
            if invalid_member is not None:
                errors.append(f"{invalid_member}: corrupt ZIP member")
    return counts, errors


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("artifacts", type=Path, nargs="+", metavar="APK_OR_AAB")
    args = parser.parse_args(argv)
    status = 0
    for path in args.artifacts:
        try:
            counts, errors = verify_artifact(path)
        except ARCHIVE_ERRORS as error:
            counts, errors = {}, [str(error)]
        if errors:
            status = 1
            for error in errors:
                print(f"{path}: {error}", file=sys.stderr)
        else:
            summary = ", ".join(f"{abi}: {count}" for abi, count in sorted(counts.items()))
            detail = "ELF and APK ZIP offsets" if path.suffix.lower() == ".apk" else "ELF only. Check ZIP offsets on generated APKs."
            print(f"{path}: 16 KB check passed for {summary} ({detail})")
    return status


if __name__ == "__main__":
    sys.exit(main())

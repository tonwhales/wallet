"""Synthetic IPAs and a codesign stand-in. No Apple tools, certificates or real builds."""
import contextlib
import hashlib
import io
import json
from pathlib import Path
import plistlib
import stat
import sys
import tempfile
import unittest
from unittest import mock
import warnings
import zipfile

import check_ios_ipa


APP = "Payload/Tonhub.app"
UI = f"{APP}/PlugIns/WUIExt.appex"
NON_UI = f"{APP}/PlugIns/WNonUIExt.appex"
HERMES = f"{APP}/Frameworks/hermes.framework"
DYLIB = f"{APP}/Frameworks/libsample.dylib"
PAYMENT = "com.apple.developer.payment-pass-provisioning"

# The stand-in keeps a "signature" next to the code: a digest of the code and what codesign prints.
FAKE_CODESIGN = '''#!{python}
import hashlib, json, plistlib, sys
from pathlib import Path
path = Path(sys.argv[-1])
def intact(code):
    signature = Path(str(code) + ".signature")
    if not signature.exists():
        return False
    binary = code / "code" if code.is_dir() else code
    return json.loads(signature.read_text())["digest"] == hashlib.sha256(binary.read_bytes()).hexdigest()
if "--verify" in sys.argv:
    nested = [Path(str(p)[:-10]) for p in path.rglob("*.signature")] if "--deep" in sys.argv else []
    if not all(map(intact, [path, *nested])):
        sys.exit(str(path) + ": invalid signature (code or signature have been modified)")
else:
    signature = Path(str(path) + ".signature")
    if not signature.exists():
        sys.exit(str(path) + ": code object is not signed at all")
    signature = json.loads(signature.read_text())
    print("Authority=" + signature["authority"], "Authority=Apple Root CA",
          "TeamIdentifier=" + signature["team"], sep="\\n", file=sys.stderr)
    if signature["entitlements"]:
        sys.stdout.buffer.write(plistlib.dumps(signature["entitlements"]))
'''


class CheckIpaTest(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.path = Path(directory.name)
        tool = self.path / "codesign"
        tool.write_text(FAKE_CODESIGN.replace("{python}", sys.executable))
        tool.chmod(0o700)
        patch = mock.patch.object(check_ios_ipa, "CODESIGN", str(tool))
        patch.start()
        self.addCleanup(patch.stop)

        self.files = {}
        self.signatures = {}
        for bundle, identifier in ((APP, "com.tonhub.app"), (UI, "com.tonhub.app.WUIExt"),
                                   (NON_UI, "com.tonhub.app.WNonUIExt")):
            self.info(bundle, CFBundleIdentifier=identifier)
            self.profile(bundle)
            self.sign(bundle, {"aps-environment": "production", PAYMENT: True})
        self.sign(HERMES)
        self.sign(DYLIB)

    def info(self, bundle, **values):
        name = f"{bundle}/Info.plist"
        current = plistlib.loads(self.files[name]) if name in self.files else {
            "CFBundleShortVersionString": "1.2.3", "CFBundleVersion": "45"}
        self.files[name] = plistlib.dumps({**current, **values})

    def profile(self, bundle, **values):
        self.files[f"{bundle}/embedded.mobileprovision"] = b"0\x82cms" + plistlib.dumps(
            {"Name": "Sample", **values}) + b"\x00signature"

    def sign(self, path, entitlements=None, **changes):
        if path in (APP, UI, NON_UI):
            bundle = plistlib.loads(self.files[f"{path}/Info.plist"])["CFBundleIdentifier"]
            groups = ["group.4CFQ3FG324.com.tonhub.app"]
            if path == APP:
                groups.append("group.cloud.Mindbox.com.tonhub.app")
            entitlements = {"application-identifier": f"4CFQ3FG324.{bundle}",
                            "com.apple.security.application-groups": groups, **(entitlements or {})}
        code = path if path.endswith(".dylib") else f"{path}/code"
        self.files.setdefault(code, b"code of " + path.encode())
        self.signatures[path] = {"digest": hashlib.sha256(self.files[code]).hexdigest(),
                                 "team": check_ios_ipa.TEAM, "authority": "Apple Distribution: Sample",
                                 "entitlements": entitlements or {}, **changes}

    def check(self, extra=(), build="45"):
        ipa = self.path / "sample.ipa"
        with zipfile.ZipFile(ipa, "w") as archive:
            for name, data in self.files.items():
                archive.writestr(name, data)
            for name, signature in self.signatures.items():
                archive.writestr(f"{name}.signature", json.dumps(signature))
            for entry, data in extra:
                archive.writestr(entry, data)
        before = ipa.read_bytes()
        stdout, stderr = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(stdout), contextlib.redirect_stderr(stderr):
            status = check_ios_ipa.main([str(ipa), "--version", "1.2.3", "--build", build])
        self.assertEqual(ipa.read_bytes(), before)
        return status, stdout.getvalue() + stderr.getvalue()

    def assertRejected(self, *messages, **options):
        status, output = self.check(**options)
        self.assertEqual(status, 1, output)
        for message in messages:
            self.assertIn(message, output)

    def test_accepts_a_distribution_ipa(self):
        status, output = self.check()
        self.assertEqual(status, 0, output)
        self.assertIn("1.2.3 (45), 2 extensions, 2 embedded libraries, SHA-256 ", output)

    def test_rejects_incompatible_signed_identity(self):
        for bundle in (APP, UI, NON_UI):
            ent = self.signatures[bundle]["entitlements"]
            for key, value in (("application-identifier", "OTHER.com.example"),
                               ("keychain-access-groups", ["OTHER.com.example"]),
                               ("keychain-access-groups", []),
                               ("com.apple.security.application-groups", []),
                               ("com.apple.security.application-groups", "not a list")):
                with self.subTest(bundle=bundle, key=key, value=value):
                    with mock.patch.dict(ent, {key: value}):
                        self.assertRejected(key)

    def test_accepts_explicit_default_keychain_group(self):
        for bundle in (APP, UI, NON_UI):
            ent = self.signatures[bundle]["entitlements"]
            ent["keychain-access-groups"] = [ent["application-identifier"]]
        self.assertEqual(self.check()[0], 0)

    def test_rejects_version_mismatches(self):
        self.assertRejected("Tonhub.app: CFBundleVersion is '45', expected '46'", build="46")
        self.info(UI, CFBundleVersion="1")
        self.info(NON_UI, CFBundleShortVersionString="1.0")
        self.assertRejected("WUIExt.appex: CFBundleVersion is '1'",
                            "WNonUIExt.appex: CFBundleShortVersionString is '1.0'")

    def test_rejects_unexpected_bundles(self):
        self.info(APP, CFBundleIdentifier="com.tonhub.app.testnet")
        self.info(UI, CFBundleIdentifier="com.tonhub.app.WNonUIExt")
        self.assertRejected("bundle ID is 'com.tonhub.app.testnet'", "extensions are [")

    def test_rejects_development_entitlements(self):
        self.sign(APP, {"aps-environment": "development", "get-task-allow": True, PAYMENT: True})
        self.sign(UI, {"aps-environment": "development", PAYMENT: True})
        self.sign(NON_UI, {"aps-environment": "production"})
        self.assertRejected("Tonhub.app: get-task-allow", "Tonhub.app: aps-environment is 'development'",
                            "WUIExt.appex: aps-environment is 'development'",
                            "WNonUIExt.appex: missing the payment-pass-provisioning")

    def test_requires_push_only_in_the_app(self):
        self.sign(UI, {PAYMENT: True})
        self.assertEqual(self.check()[0], 0)
        self.sign(APP, {PAYMENT: True})
        self.assertRejected("Tonhub.app: aps-environment is None")

    def test_rejects_profiles_for_other_distribution(self):
        for values in ({"ProvisionedDevices": ["sample"]}, {"ProvisionsAllDevices": True}):
            with self.subTest(values=values):
                self.profile(NON_UI, **values)
                self.assertRejected("WNonUIExt.appex: provisioning profile is not for the App Store")
        self.files[f"{NON_UI}/embedded.mobileprovision"] = b"unreadable"
        self.assertRejected("cannot read embedded.mobileprovision")

    def test_rejects_hermes_changed_after_signing(self):
        self.files[f"{HERMES}/code"] += b" stripped"
        self.assertRejected("hermes.framework: invalid signature", "invalid nested signature")

    def test_rejects_wrongly_signed_libraries(self):
        self.sign(HERMES, authority="Apple Development: Sample")
        self.sign(DYLIB, team="OTHERTEAM1")
        self.assertRejected("hermes.framework: not signed with a distribution certificate: Apple Development",
                            "libsample.dylib: not signed by team")
        self.signatures.pop(DYLIB)
        self.assertRejected("libsample.dylib: cannot read the signature")

    def test_checks_libraries_inside_extensions(self):
        nested = f"{UI}/Frameworks/Nested.framework"
        self.sign(nested, team="OTHERTEAM1")
        self.assertRejected("WUIExt.appex/Frameworks/Nested.framework: not signed by team")

    def test_rejects_missing_hermes(self):
        self.files.pop(f"{HERMES}/code")
        self.signatures.pop(HERMES)
        self.assertRejected("missing Frameworks/hermes.framework")

    def test_rejects_unsafe_or_ambiguous_archives(self):
        link = zipfile.ZipInfo(f"{APP}/link")
        link.create_system = 3
        link.external_attr = (stat.S_IFLNK | 0o777) << 16
        for entry, message in ((link, "symbolic link"), ("Payload/../../escape", "unsafe archive path"),
                               (f"{APP}/info.plist", "duplicate archive member"),
                               ("Payload/Other.app/Info.plist", "expected one app in Payload, found 2")):
            with self.subTest(message=message), warnings.catch_warnings():
                warnings.simplefilter("ignore")
                self.assertRejected(message, extra=[(entry, b"/etc/hosts")])

    def test_fails_without_codesign_or_a_readable_ipa(self):
        with mock.patch.object(check_ios_ipa, "CODESIGN", str(self.path / "missing")):
            self.assertRejected("No such file or directory")
        broken = self.path / "broken.ipa"
        for data in (b"", b"not a zip"):
            broken.write_bytes(data)
            with contextlib.redirect_stderr(io.StringIO()):
                self.assertEqual(check_ios_ipa.main([str(broken), "--version", "1.2.3", "--build", "45"]), 1)


if __name__ == "__main__":
    unittest.main()

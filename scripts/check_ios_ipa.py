#!/usr/bin/env python3
"""Check versions, distribution entitlements and signatures in a final App Store IPA.

Requires macOS codesign. The IPA is only read: it is unpacked into a temporary directory.
"""

import argparse
import hashlib
from pathlib import Path
import plistlib
import re
import stat
import subprocess
import sys
import tempfile
import zipfile
import zlib


CODESIGN = "/usr/bin/codesign"
TEAM = "4CFQ3FG324"
APP_ID = "com.tonhub.app"
EXTENSION_IDS = {f"{APP_ID}.WUIExt", f"{APP_ID}.WNonUIExt"}
AUTHORITIES = ("Apple Distribution: ", "iPhone Distribution: ")
IPA_ERRORS = (OSError, EOFError, ValueError, RuntimeError, zipfile.BadZipFile, zlib.error)


def codesign(*args):
    return subprocess.run([CODESIGN, *map(str, args)], capture_output=True)


def read_plist(data):
    try:
        value = plistlib.loads(data)
    except Exception as error:  # plistlib leaks parser-specific exceptions
        raise ValueError(f"invalid property list: {error}") from error
    if not isinstance(value, dict):
        raise ValueError("property list is not a dictionary")
    return value


def unpack(ipa, target):
    with zipfile.ZipFile(ipa) as archive:
        names = set()
        for entry in archive.infolist():
            # Default macOS volumes ignore case, so such names would overwrite each other.
            name = entry.filename.casefold()
            if name in names:
                raise ValueError(f"duplicate archive member {entry.filename}")
            names.add(name)
            if entry.filename.startswith("/") or ".." in entry.filename.split("/"):
                raise ValueError(f"unsafe archive path {entry.filename}")
            if stat.S_ISLNK(entry.external_attr >> 16):
                raise ValueError(f"unexpected symbolic link {entry.filename}")
        archive.extractall(target)  # Also checks the CRC of every member.


def check_signature(path):
    """Return errors and signed entitlements for one bundle or library."""
    errors = []
    result = codesign("--verify", "--strict", path)
    if result.returncode:
        errors.append("invalid signature: " + result.stderr.decode(errors="replace").strip())
    result = codesign("-d", "--verbose=2", "--entitlements", "-", "--xml", path)
    if result.returncode:
        return errors + ["cannot read the signature"], {}
    details = result.stderr.decode(errors="replace").splitlines()
    if f"TeamIdentifier={TEAM}" not in details:
        errors.append(f"not signed by team {TEAM}")
    authority = next((line[10:] for line in details if line.startswith("Authority=")), "none")
    if not authority.startswith(AUTHORITIES):
        errors.append(f"not signed with a distribution certificate: {authority}")
    return errors, read_plist(result.stdout) if result.stdout.strip() else {}


def check_profile(bundle):
    """App Store profiles list no devices, unlike development, ad hoc and enterprise ones."""
    data = (bundle / "embedded.mobileprovision").read_bytes()
    match = re.search(rb"<\?xml.*?</plist>", data, re.DOTALL)
    if not match:
        raise ValueError("cannot read embedded.mobileprovision")
    profile = read_plist(match.group())
    if "ProvisionedDevices" in profile or profile.get("ProvisionsAllDevices"):
        return ["provisioning profile is not for the App Store"]
    return []


def check_bundle(bundle, version, build, is_app):
    info = read_plist((bundle / "Info.plist").read_bytes())
    errors, entitlements = check_signature(bundle)
    errors += check_profile(bundle)
    for key, expected in (("CFBundleShortVersionString", version), ("CFBundleVersion", build)):
        if info.get(key) != expected:
            errors.append(f"{key} is {info.get(key)!r}, expected {expected!r}")
    # Release targets use the default keychain group. An absent entitlement
    # falls back to the signed application identifier. An explicit list must
    # preserve the same default and must not introduce shared keychain access.
    identifier = f"{TEAM}.{info.get('CFBundleIdentifier')}"
    if entitlements.get("application-identifier") != identifier:
        errors.append("unexpected application-identifier")
    if entitlements.get("keychain-access-groups", [identifier]) != [identifier]:
        errors.append("unexpected keychain-access-groups")
    groups = [f"group.{TEAM}.{APP_ID}"]
    if is_app:
        groups.append(f"group.cloud.Mindbox.{APP_ID}")
    actual = entitlements.get("com.apple.security.application-groups")
    if not isinstance(actual, list) or not all(isinstance(g, str) for g in actual) or sorted(actual) != sorted(groups):
        errors.append("unexpected com.apple.security.application-groups")
    if entitlements.get("get-task-allow"):
        errors.append("get-task-allow is enabled")
    aps = entitlements.get("aps-environment")
    if aps != "production" and (is_app or aps is not None):
        errors.append(f"aps-environment is {aps!r}, expected 'production'")
    if entitlements.get("com.apple.developer.payment-pass-provisioning") is not True:
        errors.append("missing the payment-pass-provisioning entitlement")
    return info.get("CFBundleIdentifier"), errors


def check_app(app, version, build):
    errors = []

    def report(path, found):
        errors.extend(f"{path.relative_to(app.parent)}: {error}" for error in found)

    identifier, found = check_bundle(app, version, build, True)
    report(app, found)
    if identifier != APP_ID:
        report(app, [f"bundle ID is {identifier!r}, expected {APP_ID!r}"])

    identifiers = []
    for extension in sorted(app.rglob("*.appex")):
        identifier, found = check_bundle(extension, version, build, False)
        identifiers.append(str(identifier))
        report(extension, found)
    if sorted(identifiers) != sorted(EXTENSION_IDS):
        report(app, [f"extensions are {sorted(identifiers)}, expected {sorted(EXTENSION_IDS)}"])

    # A build phase rewrites Hermes after it is embedded, so check every library separately.
    libraries = sorted([*app.rglob("*.framework"), *app.rglob("*.dylib")])
    if app / "Frameworks/hermes.framework" not in libraries:
        report(app, ["missing Frameworks/hermes.framework"])
    for library in libraries:
        report(library, check_signature(library)[0])

    result = codesign("--verify", "--deep", "--strict", app)
    if result.returncode:
        report(app, ["invalid nested signature: " + result.stderr.decode(errors="replace").strip()])
    return len(libraries), errors


def verify_ipa(ipa, version, build):
    with tempfile.TemporaryDirectory() as directory:
        unpack(ipa, directory)
        apps = list(Path(directory).glob("Payload/*.app"))
        if len(apps) != 1:
            raise ValueError(f"expected one app in Payload, found {len(apps)}")
        return check_app(apps[0], version, build)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("ipa", type=Path)
    parser.add_argument("--version", required=True, help="expected CFBundleShortVersionString")
    parser.add_argument("--build", required=True, help="expected CFBundleVersion, as shown in App Store Connect")
    args = parser.parse_args(argv)
    try:
        with args.ipa.open("rb") as file:
            digest = hashlib.sha256(file.read()).hexdigest()
            libraries, errors = verify_ipa(file, args.version, args.build)
    except IPA_ERRORS as error:
        errors = [str(error)]
    if errors:
        for error in errors:
            print(f"{args.ipa}: {error}", file=sys.stderr)
        return 1
    print(f"{args.ipa}: IPA check passed for {args.version} ({args.build}), "
          f"{len(EXTENSION_IDS)} extensions, {libraries} embedded libraries, SHA-256 {digest}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

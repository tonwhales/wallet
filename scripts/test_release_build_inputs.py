"""Offline checks for CI launch scripts. Never invoke an actual package manager."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]


class ReleaseInputs(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.work = Path(tmp.name)
        self.env = {"PATH": str(self.work)}
        for name in ("python3", "tr", "dirname", "bash"):
            (self.work / name).symlink_to(sys.executable if name == "python3" else shutil.which(name))

    def test_candidate_rejects_stale_codes_before_gradle(self):
        script = self.work / "ci/android/build-candidate.sh"
        script.parent.mkdir(parents=True)
        shutil.copy(ROOT / "ci/android/build-candidate.sh", script)
        (self.work / "VERSION_CODE").write_text("293\n")
        (self.work / "android").mkdir()
        gradle = self.work / "android/gradlew"
        gradle.write_text("#!/bin/sh\nexit 42\n")
        gradle.chmod(0o700)
        for code, floor, expected in (("1", "", 1), ("293", "292", 1), ("294", "292", 42),
                                      ("301", "301", 1), ("302", "301", 42), ("302", "invalid", 1)):
            with self.subTest(code=code, floor=floor):
                env = dict(self.env, ANDROID_VERSION_CODE=code, ANDROID_PLAY_VERSION_FLOOR=floor)
                result = subprocess.run(["bash", script], env=env, capture_output=True)
                self.assertEqual(result.returncode, expected, result.stderr)

    def test_ios_requires_each_value_and_preserves_special_characters(self):
        script = ROOT / "ios/ci_scripts/ci_post_clone.sh"
        path = self.work / "assets/keys.json"
        path.parent.mkdir()
        (self.work / "ios/wallet").mkdir(parents=True)
        original = (ROOT / "assets/keys.json").read_bytes()
        path.write_bytes(original)
        for command in ("brew", "pod", "yarn"):
            stub = self.work / command
            stub.write_text("#!/bin/sh\nexit 0\n")
            stub.chmod(0o700)
        names = [name for name in json.loads(original) if not name.startswith("INTERCOM_")]
        values = {name: 'sample/"&\\' + name for name in names}
        env = dict(self.env, CI_PRIMARY_REPOSITORY_PATH=str(self.work), **values)
        for name in names:
            result = subprocess.run(["/bin/sh", script], env={**env, name: ""}, capture_output=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn(name.encode(), result.stderr)
            self.assertEqual(path.read_bytes(), original)
        result = subprocess.run(["/bin/sh", script], env=env, capture_output=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(path.read_bytes()), {**json.loads(original), **values})
        self.assertNotIn(b"sample", result.stdout + result.stderr)


if __name__ == "__main__":
    unittest.main()

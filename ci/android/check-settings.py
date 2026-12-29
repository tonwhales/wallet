"""Check rendered TeamCity XML before importing the private SDK configuration."""
from pathlib import Path
import sys
import xml.etree.ElementTree as ET


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def verify(directory, publisher):
    builds = list(directory.glob("*/buildTypes/*_AndroidRehearsal.xml"))
    require(len(builds) == 1, "Expected one Android rehearsal configuration")
    project = builds[0].parents[1]
    for job in ("AndroidCheck", "AndroidRehearsal", "AndroidCandidate", "AndroidRelease"):
        release = job == "AndroidRelease"
        branch = "master" if release else "develop"
        path = project / "buildTypes" / f"{project.name}_{job}.xml"
        settings = ET.parse(path).find("settings")
        roots = settings.findall(".//vcs-entry-ref")
        require(len(roots) == 1, f"{job} needs one VCS root")
        root = ET.parse(project / "vcsRoots" / (roots[0].get("root-id") + ".xml"))
        params = {p.get("name"): p.get("value") for p in root.findall("param")}
        require(params.get("branch") == f"refs/heads/{branch}" and
                not params.get("teamcity:branchSpec"), f"Unexpected {job} branches")
        options = {p.get("name"): p.get("value") for p in settings.findall("options/option")}
        require(options.get("branchFilter") == "+:<default>" and
                options.get("allowPersonalBuildTriggering") == "false" and
                options.get("cleanBuild") == "true", f"Unsafe checkout for {job}")
        triggers = settings.findall(".//build-trigger")
        if job == "AndroidCandidate":
            require(len(triggers) == 1 and triggers[0].get("type") == "vcsTrigger" and
                    triggers[0].find(".//param[@name='branchFilter'][@value='+:<default>']") is not None,
                    "Expected the develop VCS trigger")
        else:
            require(not triggers, f"{job} must be manual")
        dep = settings.find(f".//dependency[@sourceBuildTypeId='{publisher}']")
        require(dep is not None and
                dep.find("revisionRule[@name='buildNumber'][@revision='1']") is not None and
                dep.find("artifact[@sourcePath='tapandpay.zip => .teamcity-inputs']") is not None,
                f"Check the pinned SDK for {job}")
        values = {p.get("name"): p.get("value") for p in settings.findall("parameters/param")}
        if release:
            require(values.get("env.PLAY_UPLOAD_ENABLED") == "false" and
                    values.get("env.PLAY_TRACK") == "internal", "Check Play defaults")
        else:
            require(not any(k.startswith(("env.ANDROID_UPLOAD_", "env.PLAY_")) for k in values),
                    f"Unexpected signing or Play parameters in {job}")
    print("Verified branch selection, triggers, SDK dependency and release defaults")


if __name__ == "__main__":
    verify(Path(sys.argv[1]), sys.argv[2])

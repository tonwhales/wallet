#!/bin/sh

set -e

cd "${CI_PRIMARY_REPOSITORY_PATH:-$(dirname "$0")/../..}"
python3 - <<'PYTHON'
import json
import os
from pathlib import Path

path = Path("assets/keys.json")
keys = json.loads(path.read_text())
required = (
    "APPSFLYER_KEY", "HELIUS_API_KEY", "MIXPANEL_PROD", "MIXPANEL_DEV",
    "MIXPANEL_SANDBOX", "MIXPANEL_HOLDERS_PROD", "MIXPANEL_HOLDERS_STAGE",
)
missing = [name for name in required if not os.environ.get(name, "").strip() or name not in keys]
if missing:
    raise SystemExit("Missing iOS integration settings: " + ", ".join(missing))
keys.update({name: os.environ[name] for name in required})
path.write_text(json.dumps(keys, indent=4) + "\n")
PYTHON
cd ios/wallet

export HOMEBREW_NO_INSTALL_CLEANUP=TRUE
export HOMEBREW_NO_INSTALLED_DEPENDENTS_CHECK=TRUE
# brew install cocoapods
# CocoaPods 1.15.0 is unstable, so we have to use 1.14.3 as prev stable
# brew doesn't have version pinning for cocoapods, so we have to install it manually from the commit
echo "===== Uninstalling prev cocoapods ====="
brew uninstall --ignore-dependencies cocoapods || true
# echo "===== Downloading formula ====="
# curl https://raw.githubusercontent.com/Homebrew/homebrew-core/1364b74ebeedb2eab300d62c99e12f2a6f344277/Formula/c/cocoapods.rb > cocoapods.rb
# echo "===== Installing formula ====="
# brew install cocoapods.rb
echo "===== Installing  cocoapods====="
brew install cocoapods

echo "===== Installing node ====="
# have to add node yourself
brew install node@22
# link it to the path
echo "===== Linking node ====="
brew link node@22

echo "===== Installing Yarn ====="
brew install yarn

# Install dependencies you manage with CocoaPods.
echo "===== Generating node_modules ====="
yarn install --frozen-lockfile
echo "===== Installing pods ====="
PRODUCTION=1 pod install

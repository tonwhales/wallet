#!/usr/bin/env bash
set -euo pipefail

# The develop build has no access to the release keystore or publishing identity.
: "${ANDROID_VERSION_CODE:?Set the shared CI version code}"
if [[ ! "$ANDROID_VERSION_CODE" =~ ^[1-9][0-9]{0,9}$ ]] || (( ANDROID_VERSION_CODE > 2100000000 )); then
  echo "Invalid Android version code" >&2
  exit 1
fi
if [[ -n "${ANDROID_UPLOAD_STORE_FILE:-}${ANDROID_UPLOAD_KEYSTORE_BASE64:-}${ANDROID_UPLOAD_STORE_PASSWORD:-}${ANDROID_UPLOAD_KEY_PASSWORD:-}${PLAY_SERVICE_ACCOUNT_JSON:-}" ]]; then
  echo "Remove signing and publishing parameters from the candidate build" >&2
  exit 1
fi

cd "$(dirname "$0")/../../android"
repo_code="$(tr -d '[:space:]' < ../VERSION_CODE)"
play_floor="${ANDROID_PLAY_VERSION_FLOOR:-0}"
for floor in "$repo_code" "$play_floor"; do
  if [[ ! "$floor" =~ ^(0|[1-9][0-9]{0,9})$ ]] || (( ANDROID_VERSION_CODE <= floor )); then
    echo "Use a candidate code above VERSION_CODE and the highest uploaded Play code" >&2
    exit 1
  fi
done
./gradlew --no-daemon bundleNetmainRelease "$@"
dir=app/build/outputs/bundle/netmainRelease
aab="$dir/app-netmain-release.aab"
entries="$(unzip -Z1 "$aab")"
if grep -Eiq '^META-INF/[^/]+\.(SF|RSA|DSA|EC)$' <<<"$entries"; then
  echo "Expected an unsigned bundle" >&2
  exit 1
fi
mv "$aab" "$dir/app-netmain-candidate.aab"

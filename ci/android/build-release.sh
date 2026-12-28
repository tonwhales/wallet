#!/usr/bin/env bash
set -euo pipefail

: "${ANDROID_UPLOAD_KEYSTORE_BASE64:?}"
: "${ANDROID_UPLOAD_STORE_PASSWORD:?}"
: "${ANDROID_UPLOAD_KEY_ALIAS:?}"
: "${ANDROID_VERSION_CODE:?}"
: "${ANDROID_UPLOAD_CERT_SHA256:?Set this to the Upload key certificate SHA-256 from Play Console}"

if [[ ! "$ANDROID_VERSION_CODE" =~ ^[1-9][0-9]{0,9}$ ]] || (( ANDROID_VERSION_CODE > 2100000000 )); then
  echo "ANDROID_VERSION_CODE must be an integer from 1 to 2100000000" >&2
  exit 1
fi

if [[ "${PLAY_UPLOAD_ENABLED:-false}" == "true" ]]; then
  : "${ANDROID_PLAY_VERSION_FLOOR:?Set this to the highest versionCode already uploaded to Play Console}"
  if [[ ! "$ANDROID_PLAY_VERSION_FLOOR" =~ ^(0|[1-9][0-9]{0,9})$ ]] || (( ANDROID_VERSION_CODE <= ANDROID_PLAY_VERSION_FLOOR )); then
    echo "The build versionCode must exceed ANDROID_PLAY_VERSION_FLOOR before enabling Play uploads" >&2
    exit 1
  fi
fi

normalize_fingerprint() {
  tr -d '[:space:]:' | tr '[:lower:]' '[:upper:]'
}

expected_fingerprint="$(printf '%s' "$ANDROID_UPLOAD_CERT_SHA256" | normalize_fingerprint)"
if [[ ! "$expected_fingerprint" =~ ^[0-9A-F]{64}$ ]]; then
  echo "ANDROID_UPLOAD_CERT_SHA256 must be a SHA-256 certificate fingerprint" >&2
  exit 1
fi

flavor="${ANDROID_FLAVOR:-netmain}"
case "$flavor" in
  netmain) gradle_task="bundleNetmainRelease" ;;
  nettest) gradle_task="bundleNettestRelease" ;;
  *) echo "Unknown ANDROID_FLAVOR: $flavor" >&2; exit 1 ;;
esac

repo_root="$(cd "$(dirname "$0")/../.." && pwd)"
secrets_dir="$(mktemp -d)"
trap 'rm -rf "$secrets_dir"' EXIT

(umask 077 && printf '%s' "$ANDROID_UPLOAD_KEYSTORE_BASE64" | base64 -d > "$secrets_dir/upload.keystore")
unset ANDROID_UPLOAD_KEYSTORE_BASE64
export ANDROID_UPLOAD_STORE_FILE="$secrets_dir/upload.keystore"

cd "$repo_root/android"
./gradlew --no-daemon "$gradle_task" "$@"

aab="$repo_root/android/app/build/outputs/bundle/${flavor}Release/app-${flavor}-release.aab"
if [ ! -f "$aab" ]; then
  echo "AAB not found: $aab" >&2
  exit 1
fi

jarsigner -verify "$aab" > /dev/null
certificates="$(keytool -J-Duser.language=en -J-Duser.country=US -printcert -jarfile "$aab")"
actual_fingerprint="$(printf '%s\n' "$certificates" | awk '/^[[:space:]]*SHA256:/ { print $2 }' | normalize_fingerprint)"
if [[ "$actual_fingerprint" != "$expected_fingerprint" ]]; then
  echo "AAB signer does not match the expected upload certificate" >&2
  exit 1
fi
echo "Built and verified $aab (versionCode $ANDROID_VERSION_CODE, signer SHA-256 $actual_fingerprint)"

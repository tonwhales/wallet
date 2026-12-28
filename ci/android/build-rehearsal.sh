#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/../.." && pwd)"
key_dir="$(mktemp -d)"
trap 'rm -rf "$key_dir"' EXIT

export ANDROID_FLAVOR=netmain
export ANDROID_VERSION_CODE="${ANDROID_VERSION_CODE:-$(cat "$repo_root/VERSION_CODE")}"
export PLAY_UPLOAD_ENABLED=false
unset ANDROID_UPLOAD_KEY_PASSWORD
ANDROID_UPLOAD_STORE_PASSWORD="$(openssl rand -hex 24)"
export ANDROID_UPLOAD_STORE_PASSWORD
export ANDROID_UPLOAD_KEY_ALIAS=rehearsal

keystore="$key_dir/rehearsal.p12"
keytool -genkeypair -storetype PKCS12 -keystore "$keystore" \
  -storepass:env ANDROID_UPLOAD_STORE_PASSWORD -alias "$ANDROID_UPLOAD_KEY_ALIAS" \
  -keyalg RSA -keysize 2048 -validity 30 -dname 'CN=Tonhub CI rehearsal' -noprompt
ANDROID_UPLOAD_KEYSTORE_BASE64="$(base64 < "$keystore" | tr -d '\r\n')"
ANDROID_UPLOAD_CERT_SHA256="$(keytool -exportcert -keystore "$keystore" \
  -storepass:env ANDROID_UPLOAD_STORE_PASSWORD -alias "$ANDROID_UPLOAD_KEY_ALIAS" \
  | openssl dgst -sha256 -r | cut -d ' ' -f 1)"
export ANDROID_UPLOAD_KEYSTORE_BASE64 ANDROID_UPLOAD_CERT_SHA256

"$repo_root/ci/android/build-release.sh" "$@"

output_dir="$repo_root/android/app/build/outputs/bundle/netmainRelease"
mv "$output_dir/app-netmain-release.aab" "$output_dir/app-netmain-rehearsal.aab"
echo "Rehearsal AAB: $output_dir/app-netmain-rehearsal.aab"

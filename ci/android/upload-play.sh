#!/usr/bin/env bash
set -euo pipefail

: "${PLAY_SERVICE_ACCOUNT_JSON:?}"

flavor="${ANDROID_FLAVOR:-netmain}"
track="${PLAY_TRACK:-internal}"
repo_root="$(cd "$(dirname "$0")/../.." && pwd)"

umask 077
key_file="$(mktemp)"
trap 'rm -f "$key_file"' EXIT
printf '%s' "$PLAY_SERVICE_ACCOUNT_JSON" > "$key_file"

cd "$repo_root/android"
PLAY_SERVICE_ACCOUNT_JSON_FILE="$key_file" \
  BUNDLE_GEMFILE="${BUNDLE_GEMFILE:-$repo_root/android/Gemfile}" \
  bundle exec fastlane android upload "flavor:$flavor" "track:$track"

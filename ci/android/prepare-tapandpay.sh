#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/../.." && pwd)"
sdk_dir="$repo_root/android/tapandpay_sdk"
work_dir="$(mktemp -d "$repo_root/android/.tapandpay.XXXXXX")"
trap 'rm -rf "$work_dir"' EXIT

archive="${TAPANDPAY_SDK_ZIP:-}"
expected_sha256="${TAPANDPAY_SDK_SHA256:-}"
if [[ -z "$archive" ]]; then
  : "${TAPANDPAY_SDK_URL:?Set TAPANDPAY_SDK_URL or TAPANDPAY_SDK_ZIP}"
  : "${expected_sha256:?Set TAPANDPAY_SDK_SHA256 for downloads}"
  url_pattern='^https://[^[:space:]"\\]+$'
  token_pattern='^[A-Za-z0-9._~+/-]+=*$'
  if [[ ! "$TAPANDPAY_SDK_URL" =~ $url_pattern ]]; then
    echo "TAPANDPAY_SDK_URL must be an HTTPS URL" >&2
    exit 1
  fi
  if [[ -n "${TAPANDPAY_SDK_TOKEN:-}" && ! "$TAPANDPAY_SDK_TOKEN" =~ $token_pattern ]]; then
    echo "TAPANDPAY_SDK_TOKEN must be a Bearer token" >&2
    exit 1
  fi
  archive="$work_dir/tapandpay.zip"
  if ! {
    printf 'url = "%s"\n' "$TAPANDPAY_SDK_URL"
    if [[ -n "${TAPANDPAY_SDK_TOKEN:-}" ]]; then
      printf 'header = "Authorization: Bearer %s"\n' "$TAPANDPAY_SDK_TOKEN"
    fi
  } | curl --disable --config - --fail --silent --location --proto '=https' \
      --proto-redir '=https' --connect-timeout 15 --max-time 120 --retry 2 --output "$archive"; then
    echo "Tap & Pay SDK download failed. Check the URL and read permissions." >&2
    exit 1
  fi
fi

if [[ -n "${TEAMCITY_VERSION:-}" || "$archive" == ".teamcity-inputs/tapandpay.zip" ]]; then
  : "${expected_sha256:?Set TAPANDPAY_SDK_SHA256 for the pinned SDK archive}"
fi
if [[ -n "$expected_sha256" ]]; then
  actual_sha256="$(openssl dgst -sha256 -r < "$archive" | cut -d ' ' -f 1)"
  if [[ ! "$expected_sha256" =~ ^[0-9a-f]{64}$ || "$actual_sha256" != "$expected_sha256" ]]; then
    echo "Tap & Pay SDK archive SHA-256 does not match TAPANDPAY_SDK_SHA256" >&2
    exit 1
  fi
fi

unzip -q "$archive" -d "$work_dir/sdk"
if [[ ! -d "$work_dir/sdk/com/google/android/gms/play-services-tapandpay" ]]; then
  echo "Tap & Pay SDK archive has an unexpected layout" >&2
  exit 1
fi

rm -rf "$sdk_dir"
mv "$work_dir/sdk" "$sdk_dir"
echo "TapAndPay SDK unpacked into android/tapandpay_sdk"

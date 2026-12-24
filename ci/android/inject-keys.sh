#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/../.." && pwd)"

KEYS_FILE="$repo_root/assets/keys.json" node -e '
const fs = require("fs");
const path = process.env.KEYS_FILE;
const keys = JSON.parse(fs.readFileSync(path, "utf8"));
const missing = Object.keys(keys).filter((name) => !process.env[name]);
if (missing.length > 0) {
  console.error(`Missing env variables for assets/keys.json: ${missing.join(", ")}`);
  process.exit(1);
}
for (const name of Object.keys(keys)) {
  keys[name] = process.env[name];
}
fs.writeFileSync(path, JSON.stringify(keys, null, 4) + "\n");
console.log(`Injected ${Object.keys(keys).length} keys into assets/keys.json`);
'

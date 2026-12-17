const fs = require('fs');
const child_process = require('child_process');

// Read version
const version = JSON.parse(fs.readFileSync(__dirname + '/package.json', 'utf-8')).version;

// Bump version code
let versionCode = parseInt(fs.readFileSync(__dirname + '/VERSION_CODE', 'utf-8'), 10);
versionCode++;
fs.writeFileSync(__dirname + '/VERSION_CODE', versionCode.toString());

// Keep the app and both embedded Wallet extensions on the same build.
const plist = 'ios/wallet/Info.plist';
for (const [key, value] of [['CFBundleVersion', versionCode], ['CFBundleShortVersionString', version]]) {
    child_process.execFileSync('/usr/libexec/PlistBuddy', ['-c', `Set :${key} ${value}`, plist], { cwd: __dirname });
}
// Xcode generates the extension plists from build settings.
const extensions = 'ios/WalletExtensions.xcconfig';
fs.writeFileSync(__dirname + '/' + extensions, `MARKETING_VERSION = ${version}\nCURRENT_PROJECT_VERSION = ${versionCode}\n`);

// Add updated files to git
child_process.execFileSync('git', ['add', '--', plist, extensions, 'VERSION_CODE'], { cwd: __dirname });

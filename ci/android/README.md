# Tonhub Android releases in TeamCity

## Bootstrap an empty TeamCity project

1. Create a private **Tonhub Android** project and a Git VCS root for the wallet repository. The branch containing this `.teamcity` directory must be available to TeamCity.
2. Import the settings from that branch. For the initial setup, use **Apply these settings without enabling synchronization** so TeamCity imports the DSL without writing to Git. Use the current server settings when running builds.
3. Review the generated roots and parameters before enabling builds. Only the unsigned develop candidate has a VCS trigger. Keep the signed release manual. Limit permission to run or customize the release build to release maintainers. The signed release configuration uses a dedicated Git root for `refs/heads/master`. Its first step checks the checkout against the current GitHub `master` commit before running the build scripts.

The default configuration targets on-demand Linux x86-64 Docker agents with more than 12,000 MB of reported memory on TeamCity Cloud. The Ubuntu Large instance meets this requirement with 16 GB of RAM. Each job builds its own CI image from the Dockerfile. For a self-hosted Linux x86-64 Docker agent, set the DSL context parameter `android.agent.mode` to `self-hosted` and set `system.tonhub.android.signing.agent=true` on the signing agent. The debug job runs on agents without that property.

## TeamCity parameters

| Scope | Parameter | Value |
|---|---|---|
| Project, hosted | `env.TAPANDPAY_SDK_URL` | Password parameter containing a private HTTPS download URL for the Tap & Pay Maven archive |
| Project, hosted | `env.TAPANDPAY_SDK_TOKEN` | Optional password parameter containing the source's read-only Bearer token |
| Project, self-hosted | `android.tapandpay.sdk.zip` | Absolute path to the archive on the Docker host |
| Project | `env.TAPANDPAY_SDK_SHA256` | Lowercase SHA-256 of the archive, required for HTTPS downloads |
| Android build, TeamCity artifact | `env.TAPANDPAY_SDK_ZIP` | `.teamcity-inputs/tapandpay.zip` when the build downloads the pinned archive using the artifact rule `tapandpay.zip => .teamcity-inputs` |
| Android release | `env.ANDROID_UPLOAD_KEYSTORE_BASE64` | Existing Google Play upload keystore as single-line Base64, supplied directly by its custodian |
| Android release | `env.ANDROID_UPLOAD_STORE_PASSWORD`, `env.ANDROID_UPLOAD_KEY_PASSWORD` | Keystore password and optional separate key password |
| Android release | `env.ANDROID_UPLOAD_KEY_ALIAS` | Alias in that keystore |
| Android release | `env.ANDROID_UPLOAD_CERT_SHA256` | SHA-256 displayed for the **Upload key certificate** in Play Console |
| Android release | `env.PLAY_SERVICE_ACCOUNT_JSON` | Service account credentials with the Google Play Developer API enabled and **Release apps to testing tracks** granted for this app |
| Android candidate and release | `env.ANDROID_PLAY_VERSION_FLOOR` | Highest version code already uploaded in Play Console for the app being released. Use the higher value if publishing both flavors from this configuration |

## Public repository

Use anonymous HTTPS access for the GitHub VCS root. Keep the TeamCity project and its logs and artifacts accessible only to the team. Store the SDK archive, its download URL or token, agent-specific paths, and signing and publishing credentials in private storage or TeamCity settings.

Run the signed release with the current server settings and the dedicated `master` root before adding signing and publishing credentials. Keep any public pull-request workflow isolated from these parameters and agents.

The candidate and release configurations' integration parameters populate `assets/keys.json` in the build. Use values intended for distribution in the Android app. Store upload signing credentials and the Play service account only in the release build configuration.

## Verify the pipeline before adding Play credentials

**Android: develop unsigned candidate** runs automatically for the exact `develop` branch after these settings are installed. Set the build counter above both `VERSION_CODE` and the highest uploaded Play code before enabling this job. It publishes only `app-netmain-candidate.aab`. Provide the app integration values at build configuration scope. Keep upload credentials and Play permissions out of this project’s inherited parameters. The VCS trigger does not authorize distribution.

**Android: release rehearsal** runs manually. It builds the same `netmain` release variant with the checked-in integration placeholders and generates a one-time keystore inside the job. Download `app-netmain-rehearsal.aab` from the build artifacts and check the signing fingerprint in the build log.

Do not distribute the rehearsal AAB to users. Its signing key changes on every run. Do not uninstall a wallet to make a test build install. Check real upgrades on the Play internal track with the production package and Play signing certificate.

For a private SDK publisher, set DSL context parameter `android.sdk.publisher` to its absolute build configuration ID. Keep build number 1 pinned and supply the expected archive digest in TeamCity. This references the publisher without defining it in this repository. Preserve the publisher when applying server settings. Avoid enabling VCS synchronization from an unreviewed branch.

On a self-hosted agent, set `android.tapandpay.sdk.zip` to the archive path as seen by the agent's Docker daemon. To configure `env.TAPANDPAY_SDK_SHA256`, calculate the digest of the archive locally with `openssl dgst -sha256 -r /path/to/sdk.zip` and enter it in TeamCity.

## Local checks

Use JDK 21 for the TeamCity DSL. From `.teamcity` run `mvn -Dcontext.parameters.android.sdk.publisher=Private_Sdk org.jetbrains.teamcity:teamcity-configs-maven-plugin:2026.3:generate` and then `python3 ../ci/android/check-settings.py target/generated-configs Private_Sdk`.

For the Android build use JDK 17, Node 22, Android SDK 36, Build Tools 35 and 36, NDK 28.2.13676358, CMake 3.22.1 and Python 3. Run `yarn install --frozen-lockfile`, prepare the private SDK and run `ci/android/build-rehearsal.sh`. The Gradle release task checks ELF alignment. Also check the generated APK with `scripts/check_android_page_size.py` and `zipalign -c -P 16 4`.

## Handoff for internal testing

The current release job is restricted to master. Do not change its root to develop. Signing a develop artifact requires explicit authorization from the upload key owner and a separate trusted signing job. Until then keep develop artifacts unsigned.

- Require review on develop and protect the server-side job settings. Restrict changes to build parameters and dependency selection.
- Allocate version codes from one sequence for all Play uploads. The per-job counters below are independent. Verify the highest uploaded code before enabling a second producer.
- Select the exact successful build and record its Git revision and artifact SHA-256. Verify the package, version, absence of an existing signature, and alignment. Use a clean signing agent without a checkout of the candidate repository. Never execute scripts or dependency installs from develop with credentials.
- Require approval for that specific artifact. Verify the upload certificate and preserve the signed AAB hash. Use a separate publishing identity limited to the testing track for this app. Keep personal OAuth credentials off agents.
- Install through Play over an existing store installation on a test device. Verify the Play signing certificate, wallet continuity and signing before promotion. Plan fixes with higher version codes.

## First Play release

1. In the release configuration's **General Settings**, set **Build counter** to a value above `env.ANDROID_PLAY_VERSION_FLOOR`. The pipeline uses this counter as `versionCode`. Keep it above any versions published through another workflow.
2. Run **Android: signed release bundle** for `netmain` with **Upload to Google Play testing track** unchecked. Check the build's reported signing fingerprint and AAB artifact.
3. Use a Play-compatible build and run with upload enabled and track set to `internal`. Check the package `com.tonhub.wallet`, version code and release status in Play Console. Promote the tested bundle in Play Console when approved.

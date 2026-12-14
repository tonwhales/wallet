# Tonhub Android releases in TeamCity

## Bootstrap an empty TeamCity project

1. Create a private **Tonhub Android** project and a Git VCS root for the wallet repository. The branch containing this `.teamcity` directory must be available to TeamCity.
2. Import the settings from that branch. For the initial setup, use **Apply these settings without enabling synchronization** so TeamCity imports the DSL without writing to Git. Use the current server settings when running builds.
3. Keep the two signing configurations manual. Limit permission to run or customize the release build to release maintainers. If using a feature branch for the rehearsal, switch the VCS root's default branch to the protected release branch before setting Play credentials.

The default configuration targets on-demand Linux x86-64 Docker agents with at least four vCPUs on TeamCity Cloud. The Ubuntu Small instance has only 4 GB of RAM, below the Gradle heap configured in this repository. Each job builds its own CI image from the Dockerfile. For a self-hosted Linux x86-64 Docker agent, set the DSL context parameter `android.agent.mode` to `self-hosted` and set `system.tonhub.android.signing.agent=true` on the signing agent. The debug job runs on agents without that property.

## TeamCity parameters

| Scope | Parameter | Value |
|---|---|---|
| Project, hosted | `env.TAPANDPAY_SDK_URL` | Password parameter containing a private HTTPS download URL for the Tap & Pay Maven archive |
| Project, hosted | `env.TAPANDPAY_SDK_TOKEN` | Optional password parameter containing the source's read-only Bearer token |
| Project, self-hosted | `android.tapandpay.sdk.zip` | Absolute path to the archive on the Docker host |
| Project | `env.TAPANDPAY_SDK_SHA256` | Lowercase SHA-256 of the archive, required for HTTPS downloads |
| Android release | `env.ANDROID_UPLOAD_KEYSTORE_BASE64` | Existing Google Play upload keystore as single-line Base64, supplied directly by its custodian |
| Android release | `env.ANDROID_UPLOAD_STORE_PASSWORD`, `env.ANDROID_UPLOAD_KEY_PASSWORD` | Keystore password and optional separate key password |
| Android release | `env.ANDROID_UPLOAD_KEY_ALIAS` | Alias in that keystore |
| Android release | `env.ANDROID_UPLOAD_CERT_SHA256` | SHA-256 displayed for the **Upload key certificate** in Play Console |
| Android release | `env.PLAY_SERVICE_ACCOUNT_JSON` | Service account credentials with the Google Play Developer API enabled and **Release apps to testing tracks** granted for this app |
| Android release | `env.ANDROID_PLAY_VERSION_FLOOR` | Highest version code already uploaded in Play Console for the app being released. Use the higher value if publishing both flavors from this configuration |

## Public repository

Use anonymous HTTPS access for the GitHub VCS root. Keep the TeamCity project and its logs and artifacts accessible only to the team. Store the SDK archive, its download URL or token, agent-specific paths, and signing and publishing credentials in private storage or TeamCity settings.

Run builds with the current server settings and restrict builds that can access private inputs to reviewed branches. Use the protected release branch before adding signing and publishing credentials. Keep any public pull-request workflow isolated from these parameters and agents.

The Android release configuration's integration parameters populate `assets/keys.json` in the build. Use values intended for distribution in the Android app. Store upload signing credentials and the Play service account only in the release build configuration.

## Verify the pipeline before adding Play credentials

Run **Android: release rehearsal** from the branch under review. It builds the same `netmain` release variant with the checked-in integration placeholders and generates a one-time keystore inside the job. Download `app-netmain-rehearsal.aab` from the build artifacts and check the signing fingerprint in the build log.

On a self-hosted agent, set `android.tapandpay.sdk.zip` to the archive path as seen by the agent's Docker daemon. To configure `env.TAPANDPAY_SDK_SHA256`, calculate the digest of the archive locally with `openssl dgst -sha256 -r /path/to/sdk.zip` and enter it in TeamCity.

## First Play release

1. In the release configuration's **General Settings**, set **Build counter** to a value above `env.ANDROID_PLAY_VERSION_FLOOR`. The pipeline uses this counter as `versionCode`. Keep it above any versions published through another workflow.
2. Run **Android: signed release bundle** for `netmain` with **Upload to Google Play testing track** unchecked. Check the build's reported signing fingerprint and AAB artifact.
3. Use a Play-compatible build and run with upload enabled and track set to `internal`. Check the package `com.tonhub.wallet`, version code and release status in Play Console. Promote the tested bundle in Play Console when approved.

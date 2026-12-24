import jetbrains.buildServer.configs.kotlin.*
import jetbrains.buildServer.configs.kotlin.buildSteps.ScriptBuildStep
import jetbrains.buildServer.configs.kotlin.buildSteps.script
import jetbrains.buildServer.configs.kotlin.vcs.GitVcsRoot
import jetbrains.buildServer.configs.kotlin.triggers.vcs

version = "2024.12"

val agentMode = DslContext.getParameter("android.agent.mode", "hosted")
require(agentMode in listOf("hosted", "self-hosted")) {
    "Set android.agent.mode to hosted or self-hosted"
}
val useHostedAgent = agentMode == "hosted"
val walletGitUrl = "https://github.com/tonwhales/wallet.git"
val releaseRef = "refs/heads/master"

val androidDevelopRoot = GitVcsRoot({
    id("AndroidDevelop")
    name = "Tonhub wallet develop"
    url = walletGitUrl
    branch = "refs/heads/develop"
    authMethod = anonymous()
})

// Reference the existing private SDK publisher without exporting its settings.
val sdkPublisher = DslContext.getParameter("android.sdk.publisher", "")
fun BuildType.privateSdk() {
    if (sdkPublisher.isEmpty()) return
    params {
        param("env.TAPANDPAY_SDK_ZIP", ".teamcity-inputs/tapandpay.zip")
    }
    dependencies {
        artifacts(AbsoluteId(sdkPublisher)) {
            buildRule = build("1")
            artifactRules = "tapandpay.zip => .teamcity-inputs"
        }
    }
}

val androidReleaseRoot = GitVcsRoot({
    id("AndroidReleaseMaster")
    name = "Tonhub wallet master"
    url = walletGitUrl
    branch = releaseRef
    authMethod = anonymous()
})

fun ScriptBuildStep.inAndroidImage() {
    dockerImage = "%env.ANDROID_CI_IMAGE%"
    dockerImagePlatform = ScriptBuildStep.ImagePlatform.Linux
}

fun ScriptBuildStep.withTapAndPaySdk() {
    if (!useHostedAgent) {
        dockerRunParameters = "--mount \"type=bind,source=%android.tapandpay.sdk.zip%,target=%env.TAPANDPAY_SDK_ZIP%,readonly\""
    }
}

fun BuildSteps.buildAndroidImage() {
    script {
        name = "Build Android CI image"
        scriptContent = """
            DOCKER_BUILDKIT=1 docker build --platform linux/amd64 --file ci/android/Dockerfile \
                --build-arg BUILDER_UID="${'$'}(id -u)" --build-arg BUILDER_GID="${'$'}(id -g)" \
                --tag "${'$'}ANDROID_CI_IMAGE" .
        """.trimIndent()
    }
}

fun BuildSteps.removeAndroidImage() {
    if (useHostedAgent) return

    script {
        name = "Remove build image"
        executionMode = BuildStep.ExecutionMode.ALWAYS
        scriptContent = """
            if docker image inspect "${'$'}ANDROID_CI_IMAGE" >/dev/null 2>&1; then
                docker image rm "${'$'}ANDROID_CI_IMAGE"
            fi
        """.trimIndent()
    }
}

fun BuildSteps.prepareReleaseSources(injectIntegrationKeys: Boolean) {
    script {
        name = "Prepare sources"
        scriptContent = listOfNotNull(
            "ci/android/prepare-tapandpay.sh",
            "ci/android/inject-keys.sh".takeIf { injectIntegrationKeys },
            "yarn install --frozen-lockfile",
        ).joinToString(" &&\n")
        inAndroidImage()
        withTapAndPaySdk()
    }
}

fun Requirements.androidAgent() {
    contains("teamcity.agent.jvm.os.name", "Linux")
    matches("teamcity.agent.jvm.os.arch", "amd64|x86_64")
    exists("docker.server.version")
    if (useHostedAgent) {
        equals("teamcity.agent.jbHosted", "true")
        moreThan("teamcity.agent.hardware.memorySizeMb", "12000")
    }
}

val androidCheck = BuildType({
    id("AndroidCheck")
    name = "Android: check"
    description = "Manually check reviewed changes with unit tests and a debug build."
    enablePersonalBuilds = false
    privateSdk()

    vcs {
        root(androidDevelopRoot)
        branchFilter = "+:<default>"
        cleanCheckout = true
    }

    steps {
        buildAndroidImage()
        script {
            name = "Install JS dependencies"
            scriptContent = "yarn install --frozen-lockfile"
            inAndroidImage()
        }
        script {
            name = "Unit tests"
            scriptContent = "yarn jest --ci"
            inAndroidImage()
        }
        script {
            name = "Debug build"
            scriptContent = """
                ci/android/prepare-tapandpay.sh &&
                cd android && ./gradlew --no-daemon assembleNetmainDebug
            """.trimIndent()
            inAndroidImage()
            withTapAndPaySdk()
        }
        removeAndroidImage()
    }

    requirements {
        androidAgent()
        if (!useHostedAgent) {
            doesNotExist("system.tonhub.android.signing.agent")
        }
    }
})

// These values are shipped inside the app. Never add signing credentials here.
fun BuildType.integrationKeys() {
    params {
        listOf(
            "APPSFLYER_KEY",
            "MIXPANEL_PROD",
            "MIXPANEL_DEV",
            "MIXPANEL_SANDBOX",
            "MIXPANEL_HOLDERS_PROD",
            "MIXPANEL_HOLDERS_STAGE",
            "HELIUS_API_KEY",
            "INTERCOM_ANDROID_API",
            "INTERCOM_APP",
        ).forEach { password("env.$it", "", display = ParameterDisplay.HIDDEN) }
    }
}

val androidCandidate = BuildType({
    id("AndroidCandidate")
    name = "Android: develop unsigned candidate"
    description = "Build the netmain bundle for independent review and signing."
    enablePersonalBuilds = false
    privateSdk()
    integrationKeys()
    publishArtifacts = PublishMode.SUCCESSFUL
    artifactRules = "android/app/build/outputs/bundle/netmainRelease/app-netmain-candidate.aab"

    params {
        param("env.ANDROID_VERSION_CODE", "%build.counter%")
        param("env.ANDROID_PLAY_VERSION_FLOOR", "")
    }

    vcs {
        root(androidDevelopRoot)
        branchFilter = "+:<default>"
        cleanCheckout = true
    }

    steps {
        buildAndroidImage()
        prepareReleaseSources(injectIntegrationKeys = true)
        script {
            name = "Build unsigned develop AAB"
            scriptContent = "ci/android/build-candidate.sh"
            inAndroidImage()
        }
        removeAndroidImage()
    }

    requirements {
        androidAgent()
        doesNotExist("system.tonhub.android.signing.agent")
    }

    triggers {
        vcs {
            branchFilter = "+:<default>"
        }
    }
})

val androidRehearsal = BuildType({
    id("AndroidRehearsal")
    name = "Android: release rehearsal"
    description = "Build a netmain AAB with a disposable signing key and the checked-in integration placeholders."
    enablePersonalBuilds = false
    privateSdk()
    publishArtifacts = PublishMode.SUCCESSFUL
    artifactRules = "android/app/build/outputs/bundle/netmainRelease/app-netmain-rehearsal.aab"

    params {
        param("env.ANDROID_VERSION_CODE", "%build.counter%")
    }

    vcs {
        root(androidDevelopRoot)
        branchFilter = "+:<default>"
        cleanCheckout = true
    }

    steps {
        buildAndroidImage()
        prepareReleaseSources(injectIntegrationKeys = false)
        script {
            name = "Build AAB with disposable signing key"
            scriptContent = "ci/android/build-rehearsal.sh"
            inAndroidImage()
        }
        removeAndroidImage()
    }

    requirements {
        androidAgent()
        if (!useHostedAgent) {
            doesNotExist("system.tonhub.android.signing.agent")
        }
    }
})

val androidRelease = BuildType({
    id("AndroidRelease")
    integrationKeys()
    name = "Android: signed release bundle"
    description = "Build and verify a signed AAB from protected master. Optional upload to a Play testing track."

    buildNumberPattern = "%build.counter%"
    enablePersonalBuilds = false
    privateSdk()
    publishArtifacts = PublishMode.SUCCESSFUL
    artifactRules = "android/app/build/outputs/bundle/**/*.aab"

    params {
        select("env.ANDROID_FLAVOR", "netmain", options = listOf("netmain", "nettest"))
        select("env.PLAY_TRACK", "internal", options = listOf("internal", "alpha", "beta"))
        checkbox(
            "env.PLAY_UPLOAD_ENABLED", "false",
            label = "Upload to Google Play testing track",
            display = ParameterDisplay.PROMPT,
            checked = "true", unchecked = "false",
        )
        param("env.ANDROID_VERSION_CODE", "%build.counter%")
        param("env.ANDROID_PLAY_VERSION_FLOOR", "")
        param("env.BUNDLE_GEMFILE", "/opt/fastlane/Gemfile")

        password("env.ANDROID_UPLOAD_KEYSTORE_BASE64", "", display = ParameterDisplay.HIDDEN)
        password("env.ANDROID_UPLOAD_STORE_PASSWORD", "", display = ParameterDisplay.HIDDEN)
        password("env.ANDROID_UPLOAD_KEY_PASSWORD", "", display = ParameterDisplay.HIDDEN)
        param("env.ANDROID_UPLOAD_KEY_ALIAS", "")
        param("env.ANDROID_UPLOAD_CERT_SHA256", "")
        password("env.PLAY_SERVICE_ACCOUNT_JSON", "", display = ParameterDisplay.HIDDEN)
    }

    vcs {
        root(androidReleaseRoot)
        branchFilter = "+:<default>"
        checkoutMode = CheckoutMode.ON_AGENT
        cleanCheckout = true
    }

    steps {
        script {
            name = "Verify protected master checkout"
            scriptContent = """
                set -eu
                master_ref="${'$'}(git ls-remote --exit-code "$walletGitUrl" "$releaseRef")"
                master_commit="${'$'}(echo "${'$'}master_ref" | cut -f 1)"
                checkout_commit="${'$'}(git rev-parse --verify HEAD)"
                if [ "${'$'}checkout_commit" != "${'$'}master_commit" ]; then
                    echo "Signing requires the current $releaseRef commit. Start a new build from master." >&2
                    exit 1
                fi
                echo "Verified $releaseRef at ${'$'}checkout_commit"
            """.trimIndent()
        }
        buildAndroidImage()
        prepareReleaseSources(injectIntegrationKeys = true)
        script {
            name = "Build signed AAB"
            scriptContent = "ci/android/build-release.sh"
            inAndroidImage()
        }
        script {
            name = "Upload to Play"
            scriptContent = "ci/android/upload-play.sh"
            conditions {
                equals("env.PLAY_UPLOAD_ENABLED", "true")
            }
            inAndroidImage()
        }
        removeAndroidImage()
    }

    requirements {
        androidAgent()
        if (!useHostedAgent) {
            equals("system.tonhub.android.signing.agent", "true")
        }
    }

    maxRunningBuilds = 1
})

project {
    description = "Tonhub wallet: Android builds and Play uploads"

    params {
        param("env.ANDROID_CI_IMAGE", "tonhub-android-ci:%teamcity.build.id%")
        param("env.TAPANDPAY_SDK_SHA256", "")
        if (sdkPublisher.isNotEmpty()) {
            require(useHostedAgent) { "SDK artifact mode requires hosted agents" }
        } else if (useHostedAgent) {
            password("env.TAPANDPAY_SDK_URL", "", display = ParameterDisplay.HIDDEN)
            password("env.TAPANDPAY_SDK_TOKEN", "", display = ParameterDisplay.HIDDEN)
        } else {
            param("android.tapandpay.sdk.zip", "REPLACE_WITH_AGENT_PATH_TO/tapandpay_sdk.m2repo.zip")
            param("env.TAPANDPAY_SDK_ZIP", "/opt/tapandpay_sdk.zip")
        }
    }

    vcsRoot(androidDevelopRoot)
    vcsRoot(androidReleaseRoot)
    buildType(androidCheck)
    buildType(androidRehearsal)
    buildType(androidCandidate)
    buildType(androidRelease)
}

# Development Setup Guide

This guide provides step-by-step instructions for setting up the Meal-App development environment.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Environment Setup](#environment-setup)
- [Project Setup](#project-setup)
- [API Configuration](#api-configuration)
- [Running the App](#running-the-app)
- [Building for Release](#building-for-release)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software

| Software | Version | Download |
|----------|---------|----------|
| Android Studio | Hedgehog (2023.1.1)+ | [Download](https://developer.android.com/studio) |
| JDK | 17+ | Bundled with Android Studio |
| Git | 2.x+ | [Download](https://git-scm.com/) |

### Hardware Requirements

| Requirement | Minimum | Recommended |
|-------------|---------|-------------|
| RAM | 8 GB | 16 GB |
| Disk Space | 10 GB | 20 GB |
| CPU | 4 cores | 8 cores |

### Android Device/Emulator

- **Physical Device**: Android 7.0 (API 24) or higher
- **Emulator**: API 28+ recommended for best performance

---

## Environment Setup

### 1. Install Android Studio

1. Download Android Studio from the official website
2. Run the installer and follow the setup wizard
3. Select "Standard" installation type
4. Wait for component downloads to complete

### 2. Configure Android SDK

1. Open Android Studio
2. Go to **Settings/Preferences** → **Appearance & Behavior** → **System Settings** → **Android SDK**
3. Install the following:

**SDK Platforms tab**:
- Android 14.0 (API 34) - Required
- Android 13.0 (API 33) - Recommended
- Android 7.0 (API 24) - Minimum SDK

**SDK Tools tab**:
- Android SDK Build-Tools 34
- Android SDK Command-line Tools
- Android Emulator
- Android SDK Platform-Tools

### 3. Configure Environment Variables

**macOS/Linux** (add to `~/.bashrc` or `~/.zshrc`):

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

**Windows** (System Environment Variables):

```
ANDROID_HOME = C:\Users\<username>\AppData\Local\Android\Sdk
Path += %ANDROID_HOME%\emulator
Path += %ANDROID_HOME%\platform-tools
```

### 4. Verify Installation

```bash
# Check Android SDK
adb --version
# Expected: Android Debug Bridge version X.X.X

# Check Kotlin
kotlin -version
# Expected: Kotlin version X.X.X

# Check Java
java -version
# Expected: openjdk version "17.x.x"
```

---

## Project Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/Meal-App.git
cd Meal-App
```

### 2. Open in Android Studio

1. Open Android Studio
2. Select **File** → **Open**
3. Navigate to the cloned `Meal-App` directory
4. Click **OK**
5. Wait for Gradle sync to complete

### 3. Gradle Sync

If Gradle sync doesn't start automatically:

1. Click **File** → **Sync Project with Gradle Files**
2. Wait for the sync to complete (may take several minutes first time)

### 4. Verify Project Structure

After sync, you should see:

```
Meal-App/
├── app/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/app/
│   │   │   └── res/
│   │   ├── test/
│   │   └── androidTest/
│   └── build.gradle.kts
├── gradle/
├── build.gradle.kts
└── settings.gradle.kts
```

---

## API Configuration

### 1. Obtain OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create an account or log in
3. Navigate to **API Keys** section
4. Click **Create new secret key**
5. Copy and save the key securely

**Important**: You need access to:
- GPT-4 Vision (gpt-4o) for image analysis
- GPT-4o-mini for recipe generation

### 2. Configure API Key in Project

**Option A: Direct in Code (Development Only)**

Edit `app/src/main/java/com/example/app/Server/OpenAIRepository.kt`:

```kotlin
class OpenAIRepository {
    private val apiKey = "sk-your-api-key-here"  // Replace with your key
    // ...
}
```

**Option B: Using local.properties (Recommended)**

1. Create/edit `local.properties` in project root:

```properties
OPENAI_API_KEY=sk-your-api-key-here
```

2. Update `app/build.gradle.kts`:

```kotlin
import java.util.Properties

val localProperties = Properties()
val localPropertiesFile = rootProject.file("local.properties")
if (localPropertiesFile.exists()) {
    localProperties.load(localPropertiesFile.inputStream())
}

android {
    defaultConfig {
        buildConfigField(
            "String",
            "OPENAI_API_KEY",
            "\"${localProperties.getProperty("OPENAI_API_KEY", "")}\""
        )
    }
}
```

3. Use in code:

```kotlin
private val apiKey = BuildConfig.OPENAI_API_KEY
```

**Option C: Environment Variable**

```bash
export OPENAI_API_KEY=sk-your-api-key-here
```

```kotlin
// build.gradle.kts
buildConfigField(
    "String",
    "OPENAI_API_KEY",
    "\"${System.getenv("OPENAI_API_KEY") ?: ""}\""
)
```

### 3. Verify API Configuration

Add a test button or log statement to verify:

```kotlin
Log.d("API", "Key configured: ${apiKey.take(10)}...")
```

---

## Running the App

### Option 1: Physical Device

1. **Enable Developer Options** on your Android device:
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times
   - Go back to Settings → Developer Options

2. **Enable USB Debugging**:
   - In Developer Options, enable "USB Debugging"

3. **Connect Device**:
   - Connect device via USB
   - Accept the debugging prompt on your device

4. **Run**:
   - In Android Studio, select your device from the dropdown
   - Click the **Run** button (▶️) or press `Shift + F10`

### Option 2: Android Emulator

1. **Create Virtual Device**:
   - Click **Tools** → **Device Manager**
   - Click **Create Device**
   - Select a device (e.g., Pixel 6)
   - Select a system image (API 34 recommended)
   - Click **Finish**

2. **Start Emulator**:
   - Click the **Play** button next to your virtual device

3. **Run App**:
   - Select the emulator from the device dropdown
   - Click **Run** (▶️)

### Camera Testing on Emulator

The emulator can simulate camera input:

1. Open **Extended Controls** (three dots in emulator toolbar)
2. Go to **Camera**
3. Add a custom scene or use the default
4. Alternatively, use the stock fridge images in the codebase

---

## Building for Release

### 1. Generate Signing Key

```bash
keytool -genkey -v -keystore meal-app-release.keystore \
  -alias meal-app \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

### 2. Configure Signing

Create `keystore.properties` in project root:

```properties
storeFile=../meal-app-release.keystore
storePassword=your_store_password
keyAlias=meal-app
keyPassword=your_key_password
```

Update `app/build.gradle.kts`:

```kotlin
import java.util.Properties

val keystorePropertiesFile = rootProject.file("keystore.properties")
val keystoreProperties = Properties()
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(keystorePropertiesFile.inputStream())
}

android {
    signingConfigs {
        create("release") {
            storeFile = file(keystoreProperties["storeFile"] as String)
            storePassword = keystoreProperties["storePassword"] as String
            keyAlias = keystoreProperties["keyAlias"] as String
            keyPassword = keystoreProperties["keyPassword"] as String
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            signingConfig = signingConfigs.getByName("release")
        }
    }
}
```

### 3. Build Release APK

**Via Android Studio**:
1. Select **Build** → **Generate Signed Bundle/APK**
2. Choose **APK**
3. Select your keystore
4. Choose **release** build variant
5. Click **Finish**

**Via Command Line**:

```bash
./gradlew assembleRelease
```

Output: `app/build/outputs/apk/release/app-release.apk`

### 4. Build App Bundle (for Play Store)

```bash
./gradlew bundleRelease
```

Output: `app/build/outputs/bundle/release/app-release.aab`

---

## Troubleshooting

### Common Issues

#### Gradle Sync Failed

**Issue**: "Could not resolve dependencies"

**Solution**:
```bash
# Clean and rebuild
./gradlew clean
./gradlew build

# Or in Android Studio
File → Invalidate Caches and Restart
```

#### SDK Not Found

**Issue**: "SDK location not found"

**Solution**:
Create `local.properties` in project root:
```properties
sdk.dir=/path/to/Android/Sdk
```

#### Kotlin Version Mismatch

**Issue**: "Kotlin version X.X not compatible"

**Solution**:
Update `build.gradle.kts`:
```kotlin
plugins {
    id("org.jetbrains.kotlin.android") version "1.9.0"
}
```

#### Camera Not Working

**Issue**: "Camera permission denied" or black screen

**Solution**:
1. Check AndroidManifest.xml has camera permission
2. Grant permission manually in device settings
3. For emulator, ensure camera is configured

#### API Key Not Working

**Issue**: "401 Unauthorized" from OpenAI

**Solution**:
1. Verify API key is correct
2. Check OpenAI account has credits
3. Ensure GPT-4 Vision access is enabled
4. Check API key hasn't expired

#### Build Takes Too Long

**Solution**:
1. Enable Gradle build cache:
   ```properties
   # gradle.properties
   org.gradle.caching=true
   org.gradle.parallel=true
   ```

2. Increase memory:
   ```properties
   org.gradle.jvmargs=-Xmx4096m
   ```

### Useful Commands

```bash
# Clean build
./gradlew clean

# Build debug APK
./gradlew assembleDebug

# Run all tests
./gradlew test

# Check for dependency updates
./gradlew dependencyUpdates

# Show project dependencies
./gradlew app:dependencies

# Generate lint report
./gradlew lint
```

### Log Viewing

```bash
# View all logs
adb logcat

# Filter by app
adb logcat -s "OpenAI"

# Filter by tag
adb logcat | grep -i "recipe"

# Clear logs
adb logcat -c
```

---

## IDE Recommendations

### Android Studio Plugins

| Plugin | Purpose |
|--------|---------|
| Kotlin | Kotlin language support |
| JSON To Kotlin Class | Convert JSON to data classes |
| ADB Idea | Quick ADB commands |
| Key Promoter X | Learn keyboard shortcuts |

### Useful Settings

1. **Enable Auto Import**:
   - Settings → Editor → General → Auto Import
   - Check "Add unambiguous imports on the fly"

2. **Enable Compose Preview**:
   - Settings → Experimental
   - Enable "Enable Compose preview"

3. **Format on Save**:
   - Settings → Tools → Actions on Save
   - Check "Reformat code"

---

## Next Steps

After setup is complete:

1. Run the app on a device/emulator
2. Test the camera capture feature
3. Verify API connectivity
4. Explore the codebase
5. Read other documentation files in `/docs`

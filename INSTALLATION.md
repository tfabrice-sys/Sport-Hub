# Installation Guide - Sport Hub APK

## Prerequisites

Before building the APK, ensure you have:

1. **Node.js & npm**
   ```bash
   node --version  # v16+
   npm --version   # v7+
   ```

2. **Android Studio**
   - Download from: https://developer.android.com/studio
   - Install Android SDK 31+
   - Install Android Build Tools

3. **Java Development Kit (JDK)**
   ```bash
   java -version   # JDK 11+
   ```

4. **Environment Variables** (macOS/Linux)
   ```bash
   export JAVA_HOME=$(/usr/libexec/java_home)
   export ANDROID_SDK_ROOT=~/Library/Android/sdk
   export PATH=$PATH:$ANDROID_SDK_ROOT/tools:$ANDROID_SDK_ROOT/platform-tools
   ```

   (Windows) - Set via System Properties → Environment Variables

## Step-by-Step Installation

### 1. Clone and Setup

```bash
git clone https://github.com/tfabrice-sys/Sport-Hub.git
cd Sport-Hub
npm install
```

### 2. Create Environment Configuration

The `.env` file is already configured:
```bash
REACT_APP_BACKEND_URL=https://sport-complet.preview.emergentagent.com
```

### 3. Build React Application

```bash
npm run build
```

This creates the `build/` folder with optimized production files.

### 4. Add Android Platform

```bash
npm run cap:add:android
```

This creates the `android/` folder with native Android code.

### 5. Sync Capacitor

```bash
npm run cap:sync
```

This copies your web app into the Android project.

### 6. Open in Android Studio

```bash
npm run cap:open:android
```

Or manually open:
- File → Open → `Sport-Hub/android`

## Building the APK

### Debug APK (for testing)

#### Option A: Using Android Studio
1. Click `Build` menu
2. Select `Build Bundle(s) / APK(s)` → `Build APK(s)`
3. Wait for the build to complete
4. APK will be in: `android/app/build/outputs/apk/debug/`

#### Option B: Using Command Line

```bash
cd android
./gradlew assembleDebug
```

APK location: `app/build/outputs/apk/debug/app-debug.apk`

### Release APK (for production/Play Store)

#### Step 1: Create Keystore (one-time)

```bash
keytool -genkey -v -keystore sport-hub.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias sport-hub
```

When prompted:
- Password: `[create a secure password]`
- Keystore password: `[same as above]`
- Full name, organization, etc.: Fill in as needed

**Store the keystore file safely!** You'll need it for future updates.

#### Step 2: Build Release APK

In Android Studio:
1. Click `Build` menu
2. Select `Generate Signed Bundle / APK`
3. Choose `APK`
4. Click `Next`
5. Click `Create new...` and browse to your `sport-hub.keystore`
6. Enter keystore password
7. Enter key password
8. Select `Release` build variant
9. Select both `V1` and `V2` signature versions
10. Click `Finish`

APK will be in: `android/app/release/`

#### Or via Command Line:

```bash
cd android
./gradlew assembleRelease \
  -Pandroid.injected.signing.store.file=../sport-hub.keystore \
  -Pandroid.injected.signing.store.password=[keystore-password] \
  -Pandroid.injected.signing.key.alias=sport-hub \
  -Pandroid.injected.signing.key.password=[key-password]
```

## Installing APK on Device

### Via USB

1. Connect Android device via USB
2. Enable USB Debugging on device
3. In Android Studio: `Run` → `Run 'app'`

Or via command line:

```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

### Via File Transfer

1. Transfer APK file to device
2. Tap the APK file to install
3. Allow installation from unknown sources if prompted

## Troubleshooting

### Build Fails with Gradle Error

```bash
cd android
./gradlew clean build
```

### "JAVA_HOME" not found

```bash
# macOS
export JAVA_HOME=$(/usr/libexec/java_home)

# Or find JDK path
/usr/libexec/java_home -v 11
```

### "Android SDK not found"

1. Open Android Studio
2. SDK Manager → SDK Platforms
3. Install Android 12.0 (API 31) or higher
4. Set environment variable:
   ```bash
   export ANDROID_SDK_ROOT=/path/to/android/sdk
   ```

### Backend Connection Issues

1. Verify network connectivity
2. Check backend URL: `https://sport-complet.preview.emergentagent.com`
3. Allow cleartext traffic in `android/app/src/main/AndroidManifest.xml` (already configured)

## Verifying the Build

### Check APK Size

```bash
ls -lh android/app/build/outputs/apk/debug/app-debug.apk
```

### Inspect APK Contents

```bash
unzip -l android/app/build/outputs/apk/debug/app-debug.apk | grep assets/index.html
```

### Test on Emulator

1. Android Studio → Virtual Device Manager
2. Create/Select device
3. Click Play to start emulator
4. Drag and drop APK onto emulator or use `adb install`

## Next Steps

- ✅ Test the app on Android device
- ✅ Verify backend connection works
- ✅ Test all features
- ✅ For Play Store: Submit signed APK
- ✅ Set up CI/CD pipeline for automated builds

## Support

For issues:
1. Check Android Studio logs
2. Check Logcat for runtime errors
3. Enable debug logging in `src/App.tsx`
4. Review official docs:
   - https://capacitorjs.com/docs/android
   - https://developer.android.com/docs
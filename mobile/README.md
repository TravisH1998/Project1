# Pet Sitter Offline (APK scaffold)

This is a **mobile (Android/iOS) scaffold** for a pet sitting booking app that works **offline-only**:

- **No backend required**
- **No network calls** in the app code
- Data is stored locally using **SQLite** (`expo-sqlite`)

## What’s included

- **Pets**: create/edit/delete pets
- **Bookings**: create/edit/delete bookings linked to a pet
- **Home**: simple local stats (pets, bookings, upcoming)
- **Settings**: reset local data

## Run locally

```bash
cd mobile
npm install
npm run start
```

Then press `a` to open Android (emulator/device) from the Expo CLI.

## Build an Android APK (release)

### Option A: Local Gradle build (no cloud)

Prereqs:
- Android SDK + Java installed

```bash
cd mobile
npx expo prebuild -p android
cd android
./gradlew assembleRelease
```

The APK will be at:
- `mobile/android/app/build/outputs/apk/release/app-release.apk`

### Option B: EAS Build (cloud)

Prereqs:
- An Expo account and EAS set up

```bash
cd mobile
npx eas build:configure
npx eas build -p android --profile preview
```

## Notes on “offline-only”

- This scaffold **does not perform any HTTP requests** and disables Expo OTA updates (`app.json` → `updates.enabled=false`).
- Android may still include the `INTERNET` permission depending on your build setup. If you need to **remove the permission entirely**, you can do so after `expo prebuild` by editing `android/app/src/main/AndroidManifest.xml` (or by adding a small config plugin).


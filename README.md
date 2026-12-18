# AMI đi thi bằng lái – App mobile

React Native (Expo SDK 55) + TypeScript + expo-router.

## Build local (không dùng EAS)

Yêu cầu: Android Studio + Android SDK, hoặc Xcode (iOS).

```powershell
# Cài thư viện
npm install

# Tạo thư mục android/ hoặc ios/ lần đầu (prebuild)
npx expo prebuild --clean

# Android – build APK debug
cd android
.\gradlew assembleDebug
# APK nằm ở: android/app/build/outputs/apk/debug/app-debug.apk

# Android – build APK release
.\gradlew assembleRelease
# APK nằm ở: android/app/build/outputs/apk/release/app-release.apk

# Android – build AAB (Google Play)
.\gradlew bundleRelease
# AAB nằm ở: android/app/build/outputs/bundle/release/app-release.aab

# iOS (chỉ trên macOS)
cd ios
pod install
cd ..
npx expo run:ios --configuration Release
```

### Cách nhanh hơn với `expo run`

```powershell
# Android (kết nối thiết bị hoặc mở máy ảo trước)
npx expo run:android

# Android release
npx expo run:android --variant release

# iOS
npx expo run:ios
```

> **Lưu ý:** Sau khi thay icon hoặc splash screen, chạy lại `npx expo prebuild --clean`
> trước khi build để Expo regenerate native assets.

## Chạy dev

```powershell
npm start          # Metro bundler, quét QR bằng Expo Go
npm start -- --clear   # Xoá cache Metro
```

Xem thêm hướng dẫn đầy đủ ở `CLAUDE.md`.

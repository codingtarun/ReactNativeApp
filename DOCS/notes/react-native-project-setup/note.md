# React Native Project Setup — Quick Reference

> **Definition:** React Native lets you build native mobile apps for iOS and Android using JavaScript/TypeScript and React. You write once, compile to native code for both platforms.

---

## ✅ Requirements Checklist

| Requirement | macOS | Windows | Linux |
|-------------|-------|---------|-------|
| **Node.js** ≥ 18 (LTS recommended) | ✅ | ✅ | ✅ |
| **npm** or **Yarn** | ✅ | ✅ | ✅ |
| **JDK** 17+ | ✅ | ✅ | ✅ |
| **Android Studio** + SDK | ✅ | ✅ | ✅ |
| **Xcode** (iOS only) | ✅ | ❌ | ❌ |
| **CocoaPods** (iOS only) | ✅ | ❌ | ❌ |
| **Watchman** (optional, recommended) | ✅ | ❌ | ❌ |

---

## 🚀 Step-by-Step: Create a New Project

### 1. Install the React Native CLI

```bash
npm install -g @react-native-community/cli
```

> React Native uses the **Community CLI** (not `react-native-cli` directly anymore).

### 2. Initialize the Project

```bash
npx @react-native-community/cli@latest init MyAwesomeApp
```

Or with a specific template:

```bash
npx react-native@latest init MyAwesomeApp --template react-native-template-typescript
```

### 3. Navigate & Install Dependencies

```bash
cd MyAwesomeApp
npm install
```

**For iOS (macOS only):**

```bash
cd ios && bundle install && bundle exec pod install && cd ..
```

---

## ▶️ How to Run

### Android

```bash
# Start Metro bundler (keep this running in a separate terminal)
npm start

# In another terminal
npm run android
# or
npx react-native run-android
```

**Prerequisites:**
- Android Studio installed with SDK, platform tools, and an emulator or real device connected.
- `ANDROID_HOME` environment variable set.

### iOS (macOS only)

```bash
# Start Metro bundler
npm start

# In another terminal
npm run ios
# or
npx react-native run-ios
```

**Prerequisites:**
- Xcode installed (latest stable version).
- CocoaPods dependencies installed (`pod install`).

---

## ⚠️ Common Gotchas

- **Metro bundler must be running** before you launch the app. If you see a "Cannot connect to Metro" error, run `npm start` first.
- **Android emulator not found?** Open Android Studio → Virtual Device Manager → Start an emulator. Or connect a real device with USB debugging enabled.
- **iOS build fails?** Make sure you ran `pod install` inside the `ios/` folder. Also ensure Xcode command line tools are installed: `xcode-select --install`.
- **Node version too old?** React Native requires Node ≥ 18. Use `nvm` to switch versions easily.
- **Port 8081 already in use?** Kill the process or run Metro on a different port: `npm start -- --port=8082`.

---

## 💡 Pro Tip

> Use **`npx react-native doctor`** to diagnose your environment. It checks Node, JDK, Android SDK, Xcode, CocoaPods, and more — then tells you exactly what's missing and how to fix it.

```bash
npx react-native doctor
```

---

## 🔗 Related Concepts

- [Metro Bundler](../metro-bundler/note.md) — How JavaScript is packaged for native apps.
- [React Native New Architecture](../new-architecture/note.md) — Fabric + TurboModules (the future of RN).
- [Expo vs React Native CLI](../expo-vs-cli/note.md) — When to choose managed vs bare workflow.

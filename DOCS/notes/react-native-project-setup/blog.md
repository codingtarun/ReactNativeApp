# How to Start a React Native Project in 2026: A Complete Beginner's Guide

**Meta Title:** How to Start a React Native Project in 2026 — Complete Setup Guide

**Meta Description:** Learn how to set up, run, and build your first React Native app. Covers macOS, Windows, Linux, Android, and iOS with step-by-step commands.

**Keywords:** React Native setup, React Native tutorial, mobile app development, React Native CLI, Android Studio, Xcode, JavaScript mobile apps

---

## The Problem

You want to build a mobile app. You know React. But the native development world feels overwhelming — Xcode, Android Studio, Gradle, CocoaPods, emulators, simulators, Metro bundler... Where do you even start?

This guide cuts through the noise. By the end, you'll have a running React Native app on your machine.

---

## What is React Native?

React Native is an open-source framework by Meta that lets you build **truly native** mobile applications using JavaScript and React. Unlike hybrid apps that run in a WebView, React Native compiles to native platform code. Your app uses real native UI components — not HTML rendered inside a browser.

This means:
- **One codebase** for iOS and Android.
- **Native performance** without writing Swift or Kotlin.
- **Hot reloading** so you see changes instantly as you code.

---

## What You Need Before Starting

### 1. Node.js (LTS Version)
React Native requires Node.js 18 or newer. Download it from [nodejs.org](https://nodejs.org) or use a version manager like `nvm`:

```bash
nvm install --lts
nvm use --lts
```

### 2. A Code Editor
[VS Code](https://code.visualstudio.com/) is the industry standard. Install the **ES7+ React/Redux/React-Native snippets** extension for faster coding.

### 3. Platform-Specific Tools

**For Android (all OS):**
- Android Studio (includes SDK, emulator, and build tools).
- JDK 17 or newer.

**For iOS (macOS only):**
- Xcode from the Mac App Store.
- CocoaPods (`sudo gem install cocoapods`).

---

## Step-by-Step Project Setup

### Step 1: Initialize the Project

Open your terminal and run:

```bash
npx @react-native-community/cli@latest init MyAwesomeApp
```

This scaffolds a new project with TypeScript support, native Android/iOS folders, and Metro configuration.

### Step 2: Install Native Dependencies (iOS Only)

```bash
cd MyAwesomeApp
cd ios && bundle install && bundle exec pod install && cd ..
```

CocoaPods downloads and links all iOS native libraries. You only need to do this once after creating the project or adding a new native dependency.

### Step 3: Start Metro Bundler

Metro is the JavaScript bundler for React Native. Keep it running in a dedicated terminal:

```bash
npm start
```

### Step 4: Run the App

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

If everything is configured correctly, you'll see the default React Native welcome screen on your emulator or connected device.

---

## Best Practices for Beginners

- **Always run `npx react-native doctor` first.** It diagnoses your environment and tells you what's missing.
- **Use a real device when possible.** Emulators are great, but real devices catch performance issues early.
- **Learn Flexbox deeply.** React Native uses Flexbox for all layouts, but with some differences from CSS (e.g., `flexDirection` defaults to `column`, not `row`).
- **Keep Metro running.** If you close the Metro terminal, your app can't reload JavaScript bundles.

---

## Common Mistakes to Avoid

1. **Forgetting `pod install` after adding a native library.** If you install a package with native iOS code (like `react-native-vector-icons`), always run `cd ios && pod install`.
2. **Using an outdated Node version.** React Native is strict about Node compatibility. Check `package.json` engines if builds fail mysteriously.
3. **Ignoring platform differences.** Some APIs behave differently on Android vs iOS. Test on both early and often.

---

## Conclusion

Setting up React Native takes about 30 minutes the first time, but once your environment is ready, creating new projects is as simple as one CLI command. The investment pays off — you're now writing code that powers apps on over 3 billion devices.

Start small. Build a to-do list. Add navigation. Fetch some data. Before you know it, you'll be shipping real apps.

**Ready to build?** Run `npx @react-native-community/cli@latest init YourAppName` and write your first component today.

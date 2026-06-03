<!-- From: /home/tarun/Desktop/Apps/ReactNativeApp/AGENTS.md -->
# AGENTS.md — ReactNativeApp

This file contains project-specific context for AI coding agents. The reader is assumed to know nothing about this codebase.

---

## Project Overview

This is a cross-platform mobile application built with **React Native** (v0.85.3) and bootstrapped with `@react-native-community/cli`. It targets both **Android** and **iOS**.

The app is currently a minimal starter app: the root component (`App.tsx`) renders a simple "Hello World!!!" screen wrapped in a `SafeAreaProvider`. It was created from the default template but stripped down to a bare-bones UI.

- **App name**: ReactNativeApp
- **Package name (Android)**: `com.reactnativeapp`
- **Bundle identifier (iOS)**: `ReactNativeApp`
- **Entry point**: `index.js` → `App.tsx`

---

## Technology Stack

| Layer | Technology | Version / Notes |
|-------|-----------|-----------------|
| Framework | React Native | 0.85.3 |
| React | react | 19.2.3 |
| Language (JS) | TypeScript | 5.8.3 |
| Language (Android) | Kotlin | 2.1.20 |
| Language (iOS) | Swift | — |
| Bundler | Metro | via `@react-native/metro-config` |
| Build (Android) | Gradle | Android Gradle Plugin + Kotlin Gradle Plugin |
| Build (iOS) | Xcode + CocoaPods | via `Gemfile` / `bundle install` |
| Test runner | Jest | 29.x |
| Linter | ESLint | 8.x, `@react-native` config |
| Formatter | Prettier | 2.8.8 |

### Notable Configuration Flags

- **New Architecture (Fabric + TurboModules)**: ENABLED (`newArchEnabled=true` in `android/gradle.properties`). Both Android `MainActivity` and iOS `AppDelegate` are wired for Fabric.
- **Hermes**: ENABLED (`hermesEnabled=true`). The Hermes JS engine is used on Android. iOS uses the standard React Native setup.
- **Edge-to-edge**: DISABLED (`edgeToEdgeEnabled=false`).

### Runtime Requirements

- **Node.js**: >= 22.11.0
- **Ruby**: >= 2.6.10 (for CocoaPods)
- **CocoaPods**: >= 1.13, != 1.15.0, != 1.15.1

---

## Project Structure

```
ReactNativeApp/
├── App.tsx                    # Root React component (minimal Hello World UI)
├── index.js                   # JS entry point (registers App with AppRegistry)
├── app.json                   # App metadata (name, displayName)
├── package.json               # Dependencies & npm scripts
├── tsconfig.json              # TypeScript config (extends @react-native/typescript-config)
├── metro.config.js            # Metro bundler config
├── babel.config.js            # Babel preset: module:@react-native/babel-preset
├── jest.config.js             # Jest preset: @react-native/jest-preset
├── .eslintrc.js               # ESLint root config (extends @react-native)
├── .prettierrc.js             # Prettier config
├── Gemfile                    # Ruby gems for CocoaPods & bundler
├── .bundle/config             # Bundler config (BUNDLE_PATH: vendor/bundle)
├── android/                   # Android native project
│   ├── app/
│   │   ├── build.gradle       # App-level Gradle build config
│   │   └── src/main/java/com/reactnativeapp/
│   │       ├── MainActivity.kt
│   │       └── MainApplication.kt
│   ├── build.gradle           # Project-level Gradle build config
│   ├── gradle.properties      # Gradle flags (newArchEnabled, hermesEnabled, etc.)
│   └── settings.gradle
├── ios/                       # iOS native project
│   ├── ReactNativeApp/
│   │   └── AppDelegate.swift  # Swift app delegate (New Arch compatible)
│   ├── ReactNativeApp.xcodeproj/
│   └── Podfile                # CocoaPods dependencies
├── __tests__/                 # Jest tests
│   └── App.test.tsx           # Smoke test: renders App without crashing
└── DOCS/                      # Learning hub & content generation (committed to git)
    ├── README.md
    ├── rn-smc/                # Content generation agent scripts
    └── notes/                 # Generated learning notes by topic
```

### Code Organization

The project uses a **flat root-level structure** for TypeScript/JavaScript source files. There is currently no `src/` directory. All application logic lives directly in the repository root or in `__tests__/`.

Native code is organized under:
- `android/app/src/main/java/com/reactnativeapp/` (Kotlin)
- `ios/ReactNativeApp/` (Swift)

### Documentation Hub

The `DOCS/` directory is a first-class part of the repo (not gitignored). It contains:
- `DOCS/rn-smc/` — a shell-based content generation agent that turns React Native concepts into learning packages (note, blog, LinkedIn post, image prompts).
- `DOCS/notes/<topic-slug>/` — generated content output folders.

Do not treat `DOCS/` as build output; it is curated project documentation.

---

## Build and Run Commands

All commands are run from the repository root.

### Prerequisites

- Ensure Node.js >= 22.11.0 is installed.
- For iOS: run `bundle install` once to install CocoaPods tooling, then `bundle exec pod install` inside `ios/` (required after cloning or updating native dependencies).

### Common Commands

```bash
# Start Metro bundler (dev server)
npm start

# Build and run on Android
npm run android

# Build and run on iOS
npm run ios

# Run tests
npm test

# Run linter
npm run lint
```

### Platform-Specific Build Notes

**Android:**
- Uses Gradle wrapper (`gradlew`).
- `android/app/build.gradle` defines `applicationId "com.reactnativeapp"`, `minSdkVersion 24`, `compileSdkVersion 36`, `targetSdkVersion 36`.
- `buildToolsVersion` is `36.0.0`.
- `ndkVersion` is `27.1.12297006`.
- Debug builds use the included `debug.keystore`.
- ProGuard is **disabled** in release builds (`enableProguardInReleaseBuilds = false`).

**iOS:**
- Uses Xcode project `ios/ReactNativeApp.xcodeproj`.
- CocoaPods dependencies are managed via `ios/Podfile`.
- The `AppDelegate.swift` uses `RCTReactNativeFactory` and the new `React_RCTAppDelegate` module for New Architecture support.
- Debug builds load JS from Metro; release builds load `main.jsbundle`.

---

## Code Style Guidelines

### Formatting

Prettier is configured in `.prettierrc.js`:

- `arrowParens: 'avoid'`
- `singleQuote: true`
- `trailingComma: 'all'`

### Linting

ESLint extends `@react-native`. Run `npm run lint` to check for issues.

### Comment Style

Many files include a leading JSDoc/comment block with `@format`, which signals Prettier formatting.

### Naming & Structure

- React components are defined as regular functions (not arrow functions) in the current `App.tsx`.
- Styles are defined using `StyleSheet.create()` when present.
- Native modules and components use PascalCase for class names.

---

## Testing Instructions

- **Framework**: Jest (preset: `@react-native/jest-preset`)
- **Renderer**: `react-test-renderer` for shallow/component rendering
- **Test location**: `__tests__/` directory
- **Current tests**:
  - `App.test.tsx` — verifies that `<App />` renders without throwing.

### Running Tests

```bash
npm test
```

Jest is configured in `jest.config.js` with the React Native preset. TypeScript types for Jest are included via `tsconfig.json` (`"types": ["jest"]`).

---

## Native Development Notes

### Autolinking

Android uses `autolinkLibrariesWithApp()` in `android/app/build.gradle`. iOS uses `use_native_modules!` in the `Podfile`. Native dependencies are linked automatically; manual linking is rarely required.

### Adding Native Dependencies

After installing a package with native modules (e.g., `npm install some-native-lib`):

1. **Android**: Usually no extra step (autolinking handles it). Run `npm run android`.
2. **iOS**: Run `cd ios && bundle exec pod install && cd ..`, then build.

### Safe Areas

The project depends on `react-native-safe-area-context` and wraps the app in `<SafeAreaProvider>`. Use `useSafeAreaInsets()` to respect device notches and home indicators.

---

## Security Considerations

- **Debug keystore**: The file `android/app/debug.keystore` is committed to the repository. It is safe for local development but **must never** be used for release builds.
- **Release signing**: `android/app/build.gradle` currently uses the debug signing config for release builds. Before publishing, create a dedicated release keystore and update `signingConfigs.release`.
- **ProGuard**: Disabled (`enableProguardInReleaseBuilds = false`). For production, consider enabling ProGuard/R8 to obfuscate Java bytecode.
- **CocoaPods / Ruby**: Dependency versions are pinned in `Gemfile` to avoid known-broken releases (e.g., `activesupport != 7.1.0`, `cocoapods != 1.15.0/1.15.1`).
- **Metro health checks**: Temporary files generated by Metro (`.metro-health-check*`) are gitignored.

---

## Key Files for Agents

| File | Purpose |
|------|---------|
| `App.tsx` | Root React component. Start here for UI changes. |
| `index.js` | JS entry point. Registers the app. |
| `package.json` | Scripts, dependencies, Node engine requirement. |
| `android/app/build.gradle` | Android build config, SDK versions, signing. |
| `android/gradle.properties` | Feature toggles: `newArchEnabled`, `hermesEnabled`, `edgeToEdgeEnabled`. |
| `ios/Podfile` | iOS dependencies and post-install hooks. |
| `ios/ReactNativeApp/AppDelegate.swift` | iOS app bootstrap (New Architecture). |
| `tsconfig.json` | TypeScript compiler settings. |
| `.eslintrc.js` / `.prettierrc.js` | Linting and formatting rules. |
| `DOCS/README.md` | Documentation hub overview. |

---

## Agent Interaction Rules

> **Role**: Teacher / Guide  
> **Student**: The user (beginner learning React Native)

1. **Do NOT write code or modify files for the user.** Only provide answers, explanations, and guidance in the chat.
2. **Use React Native v0.85.3 documentation** as the primary reference when answering queries.
3. **Keep answers simple.** Explain concepts in the simplest possible language, as if teaching a brand-new student.
4. **Encourage hands-on learning.** Prompt the user to implement changes themselves after explaining the concept.
5. **Be patient and supportive.** Celebrate progress and clarify without judgment.
6. **Create a learning note for every question asked.** After answering in chat, summarize the explanation into a markdown note and save it inside a new folder under `DOCS/notes/<topic-name>/`. The user may use these notes for later revision.

# Production-Level Directory Structure for React Native

## Suggested Structure

```
ReactNativeApp/
│
├── src/                        # All your code lives here
│   ├── api/                    # Talk to the internet (backend APIs)
│   ├── assets/                 # Images, fonts, icons, videos
│   ├── components/             # Reusable UI pieces (buttons, cards, inputs)
│   ├── constants/              # Things that never change (colors, app name, URLs)
│   ├── hooks/                  # Your own custom hooks
│   ├── navigation/             # Screen routing setup
│   ├── screens/                # Full pages (HomeScreen, ProfileScreen)
│   ├── services/               # Brain/business logic (calculations, local storage)
│   ├── store/                  # Global state (Redux, Zustand, or Context)
│   ├── theme/                  # App look & feel (colors, fonts, spacing)
│   ├── types/                  # TypeScript definitions
│   └── utils/                  # Small helper functions (date formatting, validators)
│
├── App.tsx                     # App entry point (keep at root)
├── index.js                    # Registers the app (keep at root)
└── package.json
```

## What Goes Where?

| Folder | Think of it as... | Example files |
|--------|-------------------|---------------|
| `src/api/` | The mailman | `userApi.ts`, `authApi.ts` |
| `src/assets/` | Your photo album | `logo.png`, `fonts/`, `icons/` |
| `src/components/` | LEGO bricks | `Button.tsx`, `Card.tsx`, `Input.tsx` |
| `src/constants/` | A rulebook | `colors.ts`, `strings.ts`, `config.ts` |
| `src/hooks/` | Superpowers | `useAuth.ts`, `useLocation.ts` |
| `src/navigation/` | A GPS router | `AppNavigator.tsx`, `AuthStack.tsx` |
| `src/screens/` | Full rooms | `HomeScreen.tsx`, `ProfileScreen.tsx` |
| `src/services/` | The brain | `storage.ts`, `notificationService.ts` |
| `src/store/` | A shared diary | `authSlice.ts`, `userStore.ts` |
| `src/theme/` | A paint palette | `colors.ts`, `typography.ts`, `spacing.ts` |
| `src/types/` | ID cards | `user.ts`, `navigation.ts` |
| `src/utils/` | Swiss army knife | `formatDate.ts`, `validateEmail.ts` |

## The Golden Rule

> If a piece of UI is used in more than one screen → put it in `components/`.
> If it is used only once → it can live inside the `screens/` folder.

## How to Move from Current Setup

Right now `App.tsx` is at the root. To switch to this structure:

1. Create a `src/` folder
2. Move `App.tsx` inside `src/` (update the import in `index.js`)
3. Create the folders above as you need them — don't create all at once!
4. Start small: make `screens/` and `components/` first

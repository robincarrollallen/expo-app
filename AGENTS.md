This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Keep `src/app/` for route entry points, route configuration, and navigation wiring. Put screen and layout implementations in matching modules under `src/features/` and re-export their entry components as defaults from the routes.
- Mirror the route file's path without its extension as a feature directory. For example, `src/app/index.tsx` maps to `src/features/index/index.tsx`, `src/app/explore.tsx` maps to `src/features/explore/index.tsx`, and `src/app/_layout.tsx` maps to `src/features/_layout/index.tsx`. Keep page-specific helpers, subcomponents, and styles in that feature directory.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Component conventions

- Put reusable UI controls directly under `src/components/` and standalone business or app-level compositions directly under `src/widgets/`. Compose each page in `src/features/`. Search the existing controls and widgets before adding one.
- Give each control and widget its own `kebab-case` directory with an `index.tsx` entry point and a matching `PascalCase` named export. For example, `src/components/app-link/index.tsx` exports `AppLink` and `src/widgets/preferences/index.tsx` exports `Preferences`. Import them by directory, such as `@/components/app-link` and `@/widgets/preferences`. Name props types `<ComponentName>Props` and keep private helpers and styles in the same directory. Use the exports required by Expo Router for route files.
- Give reusable controls typed props and callbacks. For a selection, let the caller own `value` and provide `onChange`. Pass translated labels and content through props or `children`. Keep feature state, persistence, navigation, and translation lookup in compositions or hooks owned by the feature.
- Shared controls can use other controls, theme and platform utilities, and the existing wrappers `AppText`, `AppView`, and `AppLink`. Widgets can compose controls and connect to app state or translations. Features can assemble widgets and controls. Keep dependencies flowing from routes to features, and from features to widgets and controls. Pass route-specific data and actions through props and callbacks.
- Use `AppText`, `AppView`, `useTheme()`, and the shared `Spacing` values where appropriate. Put static styles in `StyleSheet.create` and derive dynamic styles from props, interaction state, or the theme. Keep shared components compatible with iOS, Android, and Web. When implementations differ, place variants such as `index.web.tsx` beside `index.tsx` and use matching public props and exports.
- Give interactive controls a meaningful accessibility role, label, and state as applicable. Keep touch targets usable, support font scaling, and allow translated labels to wrap when needed.
- For AI-assisted changes, apply these conventions to new and edited code. Keep unrelated component migrations out of the change. Run lint and type checking and fix violations at their source without suppressing or weakening the rules.

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

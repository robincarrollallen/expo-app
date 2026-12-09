This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use the pnpm version declared in `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm exec expo install <package>  # resolves SDK-compatible package versions
pnpm start
pnpm lint
pnpm typecheck
pnpm check
pnpm dlx expo-doctor
pnpm exec expo install --fix
```

Use `pnpm exec expo install` to add application dependencies. Run `pnpm check` before declaring any task done. GitHub Actions runs the same command for pull requests and pushes to `main`.

## Navigation & Routing

- Use **Expo Router** for all navigation. Keep `src/app/` for route entry points, route configuration, and navigation wiring. Put screen and layout implementations in matching modules under `src/features/` and re-export their entry components as defaults from the routes.
- Mirror the route file's path without its extension as a feature directory. For example, `src/app/index.tsx` maps to `src/features/index/index.tsx`, `src/app/explore.tsx` maps to `src/features/explore/index.tsx`, and `src/app/_layout.tsx` maps to `src/features/_layout/index.tsx`. Keep page-specific helpers, subcomponents, and styles in that feature directory.
- Use `AppLink` for links and import `router` and `useLocalSearchParams` from `expo-router` for imperative navigation and route parameters.
- `AppLink` uses Expo Router for in-app routes and opens external HTTP(S) pages in the in-app browser on native. External pages default to a new tab on Web. The caller's `onPress` runs first and can call `event.preventDefault()` synchronously to cancel navigation.
- Docs: https://docs.expo.dev/router/introduction.md

## Component conventions

- Put reusable UI controls directly under `src/components/` and standalone business or app-level compositions directly under `src/widgets/`. Compose each page in `src/features/`. Search the existing controls and widgets before adding one.
- Give each control and widget its own `kebab-case` directory with an `index.tsx` entry point and a matching `PascalCase` named export. For example, `src/components/app-link/index.tsx` exports `AppLink` and `src/widgets/preferences/index.tsx` exports `Preferences`. Import them by directory, such as `@/components/app-link` and `@/widgets/preferences`. Name props types `<ComponentName>Props` and keep private helpers and styles in the same directory. Use the exports required by Expo Router for route files.
- Give reusable controls typed props and callbacks. For a selection, let the caller own `value` and provide `onChange`. Pass translated labels and content through props or `children`. Keep feature state, persistence, navigation, and translation lookup in compositions or hooks owned by the feature.
- Shared controls can use other controls, theme and platform utilities, and the existing wrappers `AppText`, `AppView`, and `AppLink`. Widgets can compose controls and connect to app state or translations. Features can assemble widgets and controls. Keep dependencies flowing from routes to features, and from features to widgets and controls. Pass route-specific data and actions through props and callbacks.
- Use `AppText`, `AppView`, `useTheme()`, and the shared `Spacing` values where appropriate. `AppText` applies the variant style, then an explicit `themeColor`, then the caller's `style`. Put static styles in `StyleSheet.create` and derive dynamic styles from props, interaction state, or the theme. Keep shared components compatible with iOS, Android, and Web. When implementations differ, place variants such as `index.web.tsx` beside `index.tsx` and use matching public props and exports.
- Give interactive controls a meaningful accessibility role, label, and state as applicable. Keep touch targets usable, support font scaling, and allow translated labels to wrap when needed.
- For AI-assisted changes, apply these conventions to new and edited code. Keep unrelated component migrations out of the change. Fix check failures at their source without suppressing or weakening the rules.

## Building with EAS

Use `pnpm dlx eas-cli@latest <command>` for cloud builds, signing, submissions, and over-the-air updates. Substitute that command for bare `eas` in documentation examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go can load the native modules it bundles. After adding a library with native code, use `pnpm exec expo run:ios` or `pnpm exec expo run:android` for a local development build, or run `pnpm dlx eas-cli@latest build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

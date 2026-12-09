# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies with the pnpm version in `package.json`.

   ```bash
   pnpm install --frozen-lockfile
   ```

2. Start the app

   ```bash
   pnpm start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

Define route entries in **src/app** and edit screen content in the matching directory under **src/features**. For example, **src/app/(tabs)/index.tsx** loads the home screen from **src/features/(tabs)/index/index.tsx**. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Component examples

In the main app, select **Examples** in the development tab bar to open `/component-examples`. To run the example package independently, use `pnpm examples`. Pass `--web` to open it at `http://localhost:8082/`. The main app's production builds exclude the package.

## Get a fresh project

When you're ready, run:

```bash
pnpm reset-project
```

This command can archive the starter code in **example** and creates fresh route entries in **src/app** with a home screen in **src/features/index**.

### Run checks

Run `pnpm check` to run ESLint and TypeScript together. GitHub Actions runs the same command for pull requests and pushes to `main`.

### Other setup steps

- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

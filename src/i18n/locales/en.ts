import type { Messages } from '../messages';

export const en: Messages = {
  home: 'Home',
  explore: 'Explore',
  componentExamples: __DEV__ ? 'Examples' : '',
  back: 'Back',
  docs: 'Docs',
  welcome: 'Welcome to\u00a0Expo',
  getStarted: 'get started',
  tryEditing: 'Try editing',
  devTools: 'Dev tools',
  freshStart: 'Fresh start',
  browserDevTools: 'use browser devtools',
  deviceDevTools: 'shake device or press m in terminal',
  simulatorDevTools: (shortcut) => `press ${shortcut}`,
  exploreDescription: 'This starter app includes example\ncode to help you get started.',
  expoDocs: 'Expo documentation',
  learnMore: 'Learn more',
  routing: 'File-based routing',
  routingScreens: 'The routes in src/app/(tabs) load screens from src/features/(tabs).',
  routingLayout: 'The root layout defines the stack. The layout in src/app/(tabs) defines the tabs.',
  platforms: 'Android, iOS, and web support',
  platformsDescription:
    'You can open this project on Android, iOS, and the web. To open the web version, press w in the terminal running this project.',
  images: 'Images',
  imagesDescription:
    'For static images, you can use the @2x and @3x suffixes to provide files for different screen densities.',
  colorModes: 'Light and dark mode components',
  colorModesDescription:
    'Use the theme setting to choose light or dark mode, or match your device. The useTheme() hook supplies the colors for the active theme.',
  animations: 'Animations',
  animationsDescription:
    'The src/components/collapsible/index.tsx component uses react-native-reanimated to animate opening this hint.',
  preferences: 'Preferences',
  theme: 'Theme',
  themeModes: { system: 'System', light: 'Light', dark: 'Dark' },
  language: 'Language',
};

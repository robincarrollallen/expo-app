import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { Suspense, use, useEffect } from 'react';
import { Platform } from 'react-native';

import { useAppColorScheme } from '@/hooks/use-theme';
import { languageReady, useLanguageStore } from '@/stores/modules/language';
import { themeReady } from '@/stores/modules/theme';
import { AnimatedSplashOverlay } from '@/widgets/animated-splash-overlay';
import { AppTabs } from '@/widgets/app-tabs';

SplashScreen.preventAutoHideAsync();

const preferencesReady = Promise.all([themeReady, languageReady]);

export function RootLayout() {
  return (
    <Suspense fallback={null}>
      <AppLayout />
    </Suspense>
  );
}

function AppLayout() {
  if (Platform.OS !== 'web') use(preferencesReady);

  const colorScheme = useAppColorScheme();
  const language = useLanguageStore((state) => state.language);

  useEffect(() => {
    if (Platform.OS === 'web') document.documentElement.lang = language;
  }, [language]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <AnimatedSplashOverlay />
      <AppTabs />
    </ThemeProvider>
  );
}

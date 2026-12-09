import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { Suspense, use, useEffect } from 'react';
import { Platform } from 'react-native';

import { useAppColorScheme } from '@/hooks/use-theme';
import { useTranslations } from '@/hooks/use-translations';
import { languageReady, useLanguageStore } from '@/stores/modules/language';
import { themeReady } from '@/stores/modules/theme';
import { AnimatedSplashOverlay } from '@/widgets/animated-splash-overlay';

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
  const messages = useTranslations();

  useEffect(() => {
    if (Platform.OS === 'web') document.documentElement.lang = language;
  }, [language]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <AnimatedSplashOverlay />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Protected guard={__DEV__}>
          <Stack.Screen
            name="component-examples"
            options={{ title: messages.componentExamples, headerBackTitle: messages.back }}
          />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}

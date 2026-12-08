/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useThemeStore } from '@/stores/modules/theme';

export function useAppColorScheme() {
  const systemScheme = useColorScheme();
  const mode = useThemeStore((state) => state.mode);

  return mode === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : mode;
}

export function useTheme() {
  return Colors[useAppColorScheme()];
}

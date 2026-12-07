import { useSyncExternalStore } from 'react';
import { Appearance } from 'react-native';

function subscribeToColorScheme(onChange: () => void) {
  const subscription = Appearance.addChangeListener(onChange);
  return () => subscription.remove();
}

export function useColorScheme() {
  // Use the same fallback on the server and during hydration.
  return useSyncExternalStore(subscribeToColorScheme, Appearance.getColorScheme, () => 'light');
}

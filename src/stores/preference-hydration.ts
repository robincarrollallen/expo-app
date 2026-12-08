import { Platform } from 'react-native';

export function createPreferenceHydration() {
  // The web server has no access to the browser's AsyncStorage.
  const skipHydration = Platform.OS === 'web' && typeof window === 'undefined';
  let finish: () => void;
  const ready = new Promise<void>((resolve) => {
    finish = resolve;
    if (skipHydration) resolve();
  });

  return {
    ready,
    options: {
      skipHydration,
      // On read or parse errors the app can start with the store defaults.
      onRehydrateStorage: () => finish,
    },
  };
}

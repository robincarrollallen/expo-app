import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { createPreferenceHydration } from '../preference-hydration';

export const themeModes = ['system', 'light', 'dark'] as const;
export type ThemeMode = (typeof themeModes)[number];

type ThemeState = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
};

const hydration = createPreferenceHydration();
export const themeReady = hydration.ready;

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      mode: 'system',
      setMode: (mode) => set({ mode }),
    }),
    {
      name: 'expo-app:theme',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ mode }) => ({ mode }),
      ...hydration.options,
      merge: (persisted, current) => {
        const savedMode = (persisted as { mode?: unknown } | undefined)?.mode;
        const mode = themeModes.find((option) => option === savedMode);
        return mode ? { ...current, mode } : current;
      },
    },
  ),
);

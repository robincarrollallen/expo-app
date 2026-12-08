import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { languages, type Language } from '@/i18n';

import { createPreferenceHydration } from '../preference-hydration';

type LanguageState = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const hydration = createPreferenceHydration();
export const languageReady = hydration.ready;

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'en',
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'expo-app:language',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ language }) => ({ language }),
      ...hydration.options,
      merge: (persisted, current) => {
        const savedLanguage = (persisted as { language?: unknown } | undefined)?.language;
        const language = languages.find((option) => option === savedLanguage);
        return language ? { ...current, language } : current;
      },
    },
  ),
);

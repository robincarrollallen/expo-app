import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { RadioButton } from '@/components/ui/radio-button';
import { Spacing } from '@/constants/theme';
import { useTranslations } from '@/hooks/use-translations';
import { languages, locales } from '@/i18n';
import { useLanguageStore } from '@/stores/modules/language';
import { themeModes, useThemeStore } from '@/stores/modules/theme';

export function Preferences() {
  const messages = useTranslations();
  const mode = useThemeStore((state) => state.mode);
  const setMode = useThemeStore((state) => state.setMode);
  const language = useLanguageStore((state) => state.language);
  const setLanguage = useLanguageStore((state) => state.setLanguage);

  return (
    <ThemedView type="backgroundElement" style={styles.panel}>
      <ThemedText accessibilityRole="header" style={styles.heading}>
        {messages.preferences}
      </ThemedText>
      <RadioButton
        label={messages.theme}
        options={themeModes}
        getLabel={(option) => messages.themeModes[option]}
        value={mode}
        onChange={setMode}
      />
      <RadioButton
        label={messages.language}
        options={languages}
        getLabel={(option) => locales[option].label}
        value={language}
        onChange={setLanguage}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderRadius: Spacing.four,
    gap: Spacing.three,
    padding: Spacing.three,
  },
  heading: {
    fontWeight: '700',
  },
});

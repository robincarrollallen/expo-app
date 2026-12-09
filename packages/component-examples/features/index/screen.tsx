import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView, type Edges } from 'react-native-safe-area-context';

import { AppButton } from '@/components/app-button';
import { AppText } from '@/components/app-text';
import { AppView } from '@/components/app-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import type { Language } from '@/i18n';
import { useLanguageStore } from '@/stores/modules/language';

const copy = {
  en: { heading: 'Component examples', loadingButton: 'Try AppButton loading' },
  'zh-CN': { heading: '组件示例', loadingButton: '体验 AppButton 加载状态' },
} satisfies Record<Language, { heading: string; loadingButton: string }>;

type ComponentExamplesProps = {
  safeAreaEdges?: Edges;
};

export default function ComponentExamples({ safeAreaEdges }: ComponentExamplesProps) {
  const { heading, loadingButton } = useLanguageStore((state) => copy[state.language]);

  return (
    <AppView style={styles.screen}>
      <SafeAreaView edges={safeAreaEdges} style={styles.screen}>
        <ScrollView contentContainerStyle={styles.content}>
          <AppView style={styles.examples}>
            <AppText accessibilityRole="header" type="subtitle">
              {heading}
            </AppText>
            <AppButton
              label={loadingButton}
              onPress={() => new Promise<void>((resolve) => setTimeout(resolve, 1500))}
            />
          </AppView>
        </ScrollView>
      </SafeAreaView>
    </AppView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    alignItems: 'center',
    padding: Spacing.four,
  },
  examples: {
    gap: Spacing.three,
    maxWidth: MaxContentWidth,
    width: '100%',
  },
});

import type { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';

import { AppText } from '@/components/app-text';
import { AppView } from '@/components/app-view';
import { Spacing } from '@/constants/theme';

type HintRowProps = {
  title?: string;
  hint?: ReactNode;
};

export function HintRow({
  title = 'Try editing',
  hint = 'src/features/(tabs)/index/index.tsx',
}: HintRowProps) {
  return (
    <View style={styles.stepRow}>
      <AppText type="small">{title}</AppText>
      <AppView type="backgroundSelected" style={styles.codeSnippet}>
        <AppText themeColor="textSecondary">{hint}</AppText>
      </AppView>
    </View>
  );
}

const styles = StyleSheet.create({
  stepRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  codeSnippet: {
    borderRadius: Spacing.two,
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two,
  },
});

import { version } from 'expo/package.json';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import { AppText } from '@/components/app-text';
import { AppView } from '@/components/app-view';
import { Spacing } from '@/constants/theme';
import { useAppColorScheme } from '@/hooks/use-theme';

export function WebBadge() {
  const scheme = useAppColorScheme();

  return (
    <AppView style={styles.container}>
      <AppText type="code" themeColor="textSecondary" style={styles.versionText}>
        v{version}
      </AppText>
      <Image
        source={
          scheme === 'dark'
            ? require('@/assets/images/expo-badge-white.png')
            : require('@/assets/images/expo-badge.png')
        }
        style={styles.badgeImage}
      />
    </AppView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.five,
    alignItems: 'center',
    gap: Spacing.two,
  },
  versionText: {
    textAlign: 'center',
  },
  badgeImage: {
    width: 123,
    aspectRatio: 123 / 24,
  },
});

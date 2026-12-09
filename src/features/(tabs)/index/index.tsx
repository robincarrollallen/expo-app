import * as Device from 'expo-device';
import { Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { AppView } from '@/components/app-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTranslations } from '@/hooks/use-translations';
import { AnimatedIcon } from '@/widgets/animated-icon';
import { HintRow } from '@/widgets/hint-row';
import { WebBadge } from '@/widgets/web-badge';

export function HomeScreen() {
  const messages = useTranslations();
  const devMenuHint = Platform.select({
    web: messages.browserDevTools,
    default: Device.isDevice
      ? messages.deviceDevTools
      : messages.simulatorDevTools(Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d'),
  });

  return (
    <AppView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <AppView style={styles.heroSection}>
          <AnimatedIcon />
          <AppText type="title" style={styles.title}>
            {messages.welcome}
          </AppText>
        </AppView>

        <AppText type="code" style={styles.code}>
          {messages.getStarted}
        </AppText>

        <AppView type="backgroundElement" style={styles.stepContainer}>
          <HintRow
            title={messages.tryEditing}
            hint={<AppText type="code">src/features/(tabs)/index/index.tsx</AppText>}
          />
          <HintRow
            title={messages.devTools}
            hint={<AppText type="small">{devMenuHint}</AppText>}
          />
          <HintRow
            title={messages.freshStart}
            hint={<AppText type="code">pnpm reset-project</AppText>}
          />
        </AppView>

        {Platform.OS === 'web' && <WebBadge />}
      </SafeAreaView>
    </AppView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});

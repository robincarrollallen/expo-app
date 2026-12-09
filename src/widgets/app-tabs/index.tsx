import { router } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';

import { useTheme } from '@/hooks/use-theme';
import { useTranslations } from '@/hooks/use-translations';

export function AppTabs() {
  const colors = useTheme();
  const messages = useTranslations();

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      iconColor={{ default: colors.textSecondary, selected: colors.text }}
      labelStyle={{ default: { color: colors.textSecondary }, selected: { color: colors.text } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>{messages.home}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>{messages.explore}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      {/* A disabled native trigger still emits tabPress and keeps the current tab selected. */}
      {__DEV__ && (
        <NativeTabs.Trigger
          name="open-component-examples"
          disabled
          listeners={{ tabPress: () => router.navigate('/component-examples') }}>
          <NativeTabs.Trigger.Label>{messages.componentExamples}</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf="square.grid.2x2" md="widgets" />
        </NativeTabs.Trigger>
      )}
    </NativeTabs>
  );
}

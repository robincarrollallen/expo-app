import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';
import { SymbolView } from 'expo-symbols';
import type { ComponentProps } from 'react';
import { Pressable, View, StyleSheet } from 'react-native';

import { AppLink } from '@/components/app-link';
import { AppText } from '@/components/app-text';
import { AppView } from '@/components/app-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTranslations } from '@/hooks/use-translations';

export function AppTabs() {
  const messages = useTranslations();

  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton>{messages.home}</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton>{messages.explore}</TabButton>
          </TabTrigger>
          {__DEV__ && (
            <AppLink href="/component-examples" asChild>
              <TabButton>{messages.componentExamples}</TabButton>
            </AppLink>
          )}
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & Pick<ComponentProps<typeof Pressable>, 'ref'>;

function TabButton({ children, isFocused, ...props }: TabButtonProps) {
  return (
    <Pressable {...props} style={({ pressed }) => pressed && styles.pressed}>
      <AppView
        type={isFocused ? 'backgroundSelected' : 'backgroundElement'}
        style={styles.tabButtonView}>
        <AppText type="small" themeColor={isFocused ? 'text' : 'textSecondary'}>
          {children}
        </AppText>
      </AppView>
    </Pressable>
  );
}

function CustomTabList(props: TabListProps) {
  const colors = useTheme();
  const messages = useTranslations();

  return (
    <View {...props} style={styles.tabListContainer}>
      <AppView
        type="backgroundElement"
        style={[styles.innerContainer, __DEV__ && styles.wrappingTabs]}>
        <AppText type="smallBold" style={styles.brandText}>
          Expo Starter
        </AppText>

        {props.children}

        <AppLink href="https://docs.expo.dev" asChild>
          <Pressable style={styles.externalPressable}>
            <AppText type="link">{messages.docs}</AppText>
            <SymbolView
              tintColor={colors.text}
              name={{ ios: 'arrow.up.right.square', web: 'link' }}
              size={12}
            />
          </Pressable>
        </AppLink>
      </AppView>
    </View>
  );
}

const styles = StyleSheet.create({
  tabListContainer: {
    position: 'absolute',
    width: '100%',
    padding: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  innerContainer: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.five,
    borderRadius: Spacing.five,
    flexDirection: 'row',
    alignItems: 'center',
    flexGrow: 1,
    gap: Spacing.two,
    maxWidth: MaxContentWidth,
  },
  wrappingTabs: {
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  brandText: {
    marginRight: 'auto',
  },
  pressed: {
    opacity: 0.7,
  },
  tabButtonView: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },
  externalPressable: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.one,
    marginLeft: Spacing.three,
  },
});

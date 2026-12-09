import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppLink } from '@/components/app-link';
import { AppText } from '@/components/app-text';
import { AppView } from '@/components/app-view';
import { Collapsible } from '@/components/collapsible';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTranslations } from '@/hooks/use-translations';
import { Preferences } from '@/widgets/preferences';
import { WebBadge } from '@/widgets/web-badge';

export function ExploreScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();
  const messages = useTranslations();

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <AppView style={styles.container}>
        <AppView style={styles.titleContainer}>
          <AppText type="subtitle">{messages.explore}</AppText>
          <AppText style={styles.centerText} themeColor="textSecondary">
            {messages.exploreDescription}
          </AppText>

          <AppLink href="https://docs.expo.dev" asChild>
            <Pressable style={({ pressed }) => pressed && styles.pressed}>
              <AppView type="backgroundElement" style={styles.linkButton}>
                <AppText type="link">{messages.expoDocs}</AppText>
                <SymbolView
                  tintColor={theme.text}
                  name={{ ios: 'arrow.up.right.square', android: 'link', web: 'link' }}
                  size={12}
                />
              </AppView>
            </Pressable>
          </AppLink>
        </AppView>

        <AppView style={styles.sectionsWrapper}>
          <Preferences />

          <Collapsible title={messages.routing}>
            <AppText type="small">{messages.routingScreens}</AppText>
            <AppText type="small">{messages.routingLayout}</AppText>
            <AppLink href="https://docs.expo.dev/router/introduction">
              <AppText type="linkPrimary">{messages.learnMore}</AppText>
            </AppLink>
          </Collapsible>

          <Collapsible title={messages.platforms}>
            <AppView type="backgroundElement" style={styles.collapsibleContent}>
              <AppText type="small">{messages.platformsDescription}</AppText>
              <Image
                source={require('@/assets/images/tutorial-web.png')}
                style={styles.imageTutorial}
              />
            </AppView>
          </Collapsible>

          <Collapsible title={messages.images}>
            <AppText type="small">{messages.imagesDescription}</AppText>
            <Image source={require('@/assets/images/react-logo.png')} style={styles.imageReact} />
            <AppLink href="https://reactnative.dev/docs/images">
              <AppText type="linkPrimary">{messages.learnMore}</AppText>
            </AppLink>
          </Collapsible>

          <Collapsible title={messages.colorModes}>
            <AppText type="small">{messages.colorModesDescription}</AppText>
            <AppLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
              <AppText type="linkPrimary">{messages.learnMore}</AppText>
            </AppLink>
          </Collapsible>

          <Collapsible title={messages.animations}>
            <AppText type="small">{messages.animationsDescription}</AppText>
          </Collapsible>
        </AppView>
        {Platform.OS === 'web' && <WebBadge />}
      </AppView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
  },
  titleContainer: {
    gap: Spacing.three,
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
  },
  centerText: {
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  linkButton: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
    justifyContent: 'center',
    gap: Spacing.one,
    alignItems: 'center',
  },
  sectionsWrapper: {
    gap: Spacing.five,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  collapsibleContent: {
    alignItems: 'center',
  },
  imageTutorial: {
    width: '100%',
    aspectRatio: 296 / 171,
    borderRadius: Spacing.three,
    marginTop: Spacing.two,
  },
  imageReact: {
    width: 100,
    height: 100,
    alignSelf: 'center',
  },
});

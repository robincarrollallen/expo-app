import { Link } from 'expo-router';
import { openBrowserAsync, WebBrowserPresentationStyle } from 'expo-web-browser';
import { isValidElement, type ComponentProps } from 'react';
import { Pressable } from 'react-native';

import { isWeb } from '@/constants/platform';

type AppLinkProps = ComponentProps<typeof Link>;

export function AppLink({ href, onPress, target, ...rest }: AppLinkProps) {
  const resolvedHref = Link.resolveHref(href);
  const isWebUrl = /^(?:https?:)?\/\//i.test(resolvedHref);
  const linkTarget = target ?? (isWebUrl ? '_blank' : undefined);

  // On Web, a Pressable child reads anchor attributes from hrefAttrs.
  const pressableAnchorProps =
    isWeb && rest.asChild && isValidElement(rest.children) && rest.children.type === Pressable
      ? { hrefAttrs: { target: linkTarget, rel: rest.rel, download: rest.download } }
      : undefined;

  return (
    <Link
      {...rest}
      {...pressableAnchorProps}
      href={href}
      target={linkTarget}
      onPress={async (event) => {
        onPress?.(event);
        if (event.defaultPrevented || isWeb || !isWebUrl) return;

        event.preventDefault();
        const browserUrl = resolvedHref.startsWith('//') ? `https:${resolvedHref}` : resolvedHref;
        await openBrowserAsync(browserUrl, {
          presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
        });
      }}
    />
  );
}

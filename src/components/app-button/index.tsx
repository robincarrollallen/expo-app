import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { AppText } from '@/components/app-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type AppButtonProps = {
  label: string;
  /** Return the action's promise to keep the button busy until it settles. */
  onPress: (event: GestureResponderEvent) => void | PromiseLike<unknown>;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function AppButton({ label, onPress, loading = false, disabled = false, style }: AppButtonProps) {
  const theme = useTheme();
  const pressInFlight = useRef(false);
  const [pending, setPending] = useState(false);
  const isLoading = loading || pending;
  const isDisabled = disabled || isLoading;

  function handlePress(event: GestureResponderEvent) {
    if (isDisabled || pressInFlight.current) return;

    const action = onPress(event);
    if (!action) return;

    pressInFlight.current = true;
    setPending(true);

    return Promise.resolve(action).finally(() => {
      pressInFlight.current = false;
      setPending(false);
    });
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      aria-busy={isLoading}
      disabled={isDisabled}
      onPress={handlePress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: theme.backgroundElement },
        style,
        pressed && !isDisabled && { backgroundColor: theme.backgroundSelected },
        disabled && !isLoading && styles.disabled,
      ]}>
      <AppText style={[styles.label, isLoading && styles.hiddenLabel]}>{label}</AppText>
      {isLoading && (
        <ActivityIndicator aria-hidden color={theme.text} style={StyleSheet.absoluteFill} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    minWidth: 48,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.two,
  },
  label: {
    textAlign: 'center',
  },
  hiddenLabel: {
    opacity: 0,
  },
  disabled: {
    opacity: 0.55,
  },
});

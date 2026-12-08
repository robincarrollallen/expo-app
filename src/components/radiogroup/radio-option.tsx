import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

export type RadioOptionProps = {
  groupName: string;
  label: string;
  value: string;
  checked: boolean;
  onSelect: () => void;
  style: StyleProp<ViewStyle>;
  children: ReactNode;
};

export function RadioOption({ label, checked, onSelect, style, children }: RadioOptionProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ checked }}
      onPress={onSelect}
      style={({ pressed }) => [style, pressed && styles.pressed]}>
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
});

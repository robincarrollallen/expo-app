import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type RadioButtonProps<Option extends string> = {
  label: string;
  options: readonly Option[];
  getLabel: (option: Option) => string;
  value: Option;
  onChange: (option: Option) => void;
};

export function RadioButton<Option extends string>({
  label,
  options,
  getLabel,
  value,
  onChange,
}: RadioButtonProps<Option>) {
  const theme = useTheme();

  return (
    <View style={styles.group}>
      <ThemedText type="smallBold">{label}</ThemedText>
      <View role="group" accessibilityLabel={label} style={styles.options}>
        {options.map((option) => {
          const selected = option === value;
          return (
            <Pressable
              key={option}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              aria-pressed={selected}
              onPress={() => onChange(option)}
              style={({ pressed }) => [
                styles.option,
                {
                  backgroundColor: selected ? theme.backgroundSelected : theme.background,
                  borderColor: selected ? theme.text : theme.backgroundSelected,
                },
                pressed && styles.pressed,
              ]}>
              <ThemedText type={selected ? 'smallBold' : 'small'}>{getLabel(option)}</ThemedText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: Spacing.two,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  option: {
    borderWidth: 1,
    borderRadius: Spacing.three,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  pressed: {
    opacity: 0.7,
  },
});

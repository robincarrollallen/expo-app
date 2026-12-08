import { useId } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { RadioOption } from './radio-option';

type RadioGroupProps<Option extends string> = {
  label: string;
  options: readonly Option[];
  getLabel: (option: Option) => string;
  value: Option;
  onChange: (option: Option) => void;
  button?: boolean;
};

export function RadioGroup<Option extends string>({
  label,
  options,
  getLabel,
  value,
  onChange,
  button = false,
}: RadioGroupProps<Option>) {
  const theme = useTheme();
  const groupName = useId();

  return (
    <View style={styles.group}>
      <AppText type="smallBold">{label}</AppText>
      <View role="radiogroup" accessibilityLabel={label} style={styles.options}>
        {options.map((option) => {
          const selected = option === value;
          const optionLabel = getLabel(option);

          return (
            <RadioOption
              key={option}
              groupName={groupName}
              label={optionLabel}
              value={option}
              checked={selected}
              onSelect={() => onChange(option)}
              style={[
                styles.option,
                button
                  ? [
                      styles.button,
                      {
                        backgroundColor: selected ? theme.backgroundSelected : theme.background,
                        borderColor: selected ? theme.text : theme.backgroundSelected,
                      },
                    ]
                  : styles.radio,
              ]}>
              {!button && (
                <View
                  aria-hidden
                  style={[styles.indicator, { borderColor: selected ? theme.text : theme.textSecondary }]}>
                  {selected && <View style={[styles.dot, { backgroundColor: theme.text }]} />}
                </View>
              )}
              <AppText type={button && selected ? 'smallBold' : 'small'} style={styles.optionLabel}>
                {optionLabel}
              </AppText>
            </RadioOption>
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
    justifyContent: 'center',
    minHeight: 48,
    paddingVertical: Spacing.two,
  },
  button: {
    borderWidth: 1,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  radio: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.two,
  },
  optionLabel: {
    flexShrink: 1,
  },
  indicator: {
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    width: 20,
    height: 20,
    borderWidth: 2,
    borderRadius: 10,
  },
  dot: {
    width: Spacing.two,
    height: Spacing.two,
    borderRadius: Spacing.one,
  },
});

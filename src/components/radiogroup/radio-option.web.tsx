import { View } from 'react-native';

import classes from './radio-option.module.css';
import type { RadioOptionProps } from './radio-option';

export function RadioOption({
  groupName,
  label,
  value,
  checked,
  onSelect,
  style,
  children,
}: RadioOptionProps) {
  return (
    <div className={classes.option}>
      <input
        aria-label={label}
        type="radio"
        name={groupName}
        value={value}
        checked={checked}
        onChange={onSelect}
        className={classes.input}
      />
      <View aria-hidden style={style}>
        {children}
      </View>
    </div>
  );
}

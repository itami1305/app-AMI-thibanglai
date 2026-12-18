import { Pressable, StyleSheet, View } from 'react-native';

import { colors, rs, useRoleTheme } from '@/theme';
import { AppText } from './app-text';

interface Props<T extends string> {
  options: readonly { value: T; label: string }[];
  selected: readonly T[];
  onToggle: (value: T) => void;
  columns?: number;
  /** Cho chọn nhiều; mặc định chỉ một. */
  multiple?: boolean;
  colorOf?: (value: T) => string;
}

/** Nhóm nút chọn (loại buổi, điểm danh, hạng được dạy...). */
export function Choice<T extends string>({ options, selected, onToggle, columns = 2, multiple, colorOf }: Props<T>) {
  const theme = useRoleTheme();
  return (
    <View style={styles.grid}>
      {options.map(({ value, label }) => {
        const on = selected.includes(value);
        const custom = colorOf?.(value);
        return (
          <View key={value} style={[styles.cell, { width: `${100 / columns}%` }]}>
            <Pressable
              accessibilityRole={multiple ? 'checkbox' : 'radio'}
              accessibilityState={{ checked: on }}
              onPress={() => onToggle(value)}
              style={[styles.option, on && { backgroundColor: custom ?? theme.accent, borderColor: custom ?? theme.accent }]}>
              <AppText size={13.8} weight={600} align="center" color={on ? (custom ? colors.white : theme.onAccent) : '#3f4650'}>
                {label}
              </AppText>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', margin: rs(-4) },
  cell: { padding: rs(4) },
  option: { minHeight: rs(44), borderRadius: rs(8), borderWidth: 1.2, borderColor: '#aab1bc', backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', paddingHorizontal: rs(6) },
});

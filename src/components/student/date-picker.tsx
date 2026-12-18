import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Section } from '@/components/ui/card';
import { colors, rs, useRoleTheme } from '@/theme';
import { dayLabel, shortDate, shortWeekday } from '@/utils/format';

interface Props {
  days: string[];
  value: string;
  onChange: (day: string) => void;
  /** Các ngày có ca; hiện chấm bên dưới. */
  open: Set<string>;
}

export function DatePicker({ days, value, onChange, open }: Props) {
  const theme = useRoleTheme();
  return (
    <Section title="Chọn ngày">
      <View style={styles.grid}>
        {days.map((day) => {
          const on = day === value;
          return (
            <View key={day} style={styles.cell}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${dayLabel(day)}${open.has(day) ? ', có ca' : ''}`}
                accessibilityState={{ selected: on }}
                onPress={() => onChange(day)}
                style={[styles.day, on && { backgroundColor: theme.accent, borderColor: theme.accent }]}>
                <AppText size={12.5} color={on ? theme.onAccent : colors.muted}>
                  {shortWeekday(day)}
                </AppText>
                <AppText size={13.5} weight={700} color={on ? theme.onAccent : colors.text}>
                  {shortDate(day)}
                </AppText>
                <View style={[styles.dot, open.has(day) && { backgroundColor: on ? theme.onAccent : theme.accent }]} />
              </Pressable>
            </View>
          );
        })}
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', margin: rs(-3) },
  cell: { width: `${100 / 7}%`, padding: rs(2.5) },
  day: { minHeight: rs(56), borderRadius: rs(8), borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  dot: { width: rs(5), height: rs(5), borderRadius: rs(3) },
});

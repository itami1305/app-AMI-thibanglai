import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { colors, rs, useRoleTheme } from '@/theme';
import { dayLabel, shortDate, shortWeekday } from '@/utils/format';

interface Props {
  days: string[];
  value: string;
  marked: Set<string>;
  onChange: (day: string) => void;
  onMove: (step: 1 | -1) => void;
}

/** Bảy ngày, chuyển tuần bằng hai mũi tên. */
export function WeekPicker({ days, value, marked, onChange, onMove }: Props) {
  const { accent, onAccent, deep } = useRoleTheme();
  return (
    <Card style={styles.card}>
      <View style={styles.head}>
        <Pressable accessibilityRole="button" accessibilityLabel="Tuần trước" onPress={() => onMove(-1)} style={styles.arrow}>
          <Icon name="phai" color={deep} flip />
        </Pressable>
        <AppText weight={600}>{`${shortDate(days[0] ?? value)} - ${shortDate(days[6] ?? value)}`}</AppText>
        <Pressable accessibilityRole="button" accessibilityLabel="Tuần sau" onPress={() => onMove(1)} style={styles.arrow}>
          <Icon name="phai" color={deep} />
        </Pressable>
      </View>
      <View style={styles.days}>
        {days.map((day) => {
          const on = day === value;
          return (
            <Pressable
              key={day}
              accessibilityRole="button"
              accessibilityLabel={`${dayLabel(day)}${marked.has(day) ? ', có ca' : ''}`}
              accessibilityState={{ selected: on }}
              onPress={() => onChange(day)}
              style={[styles.day, on && { backgroundColor: accent, borderColor: accent }]}>
              <AppText size={12.5} color={on ? onAccent : colors.muted}>
                {shortWeekday(day)}
              </AppText>
              <AppText size={15} weight={700} color={on ? onAccent : colors.text}>
                {day.slice(8)}
              </AppText>
              <View style={[styles.dot, marked.has(day) && { backgroundColor: on ? onAccent : accent }]} />
            </Pressable>
          );
        })}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { paddingTop: rs(6), gap: rs(4) },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  arrow: { width: rs(44), height: rs(40), alignItems: 'center', justifyContent: 'center' },
  days: { flexDirection: 'row', gap: rs(5) },
  day: { flex: 1, minHeight: rs(56), borderRadius: rs(8), borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  dot: { width: rs(5), height: rs(5), borderRadius: rs(3) },
});

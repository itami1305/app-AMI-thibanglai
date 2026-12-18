import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, rs, useRoleTheme } from '@/theme';
import { addMonths, dayLabel, monthDays, today } from '@/utils/format';
import { AppText } from './app-text';
import { Icon } from './icon';
import { Sheet } from './sheet';

interface PickerProps {
  /** Ngày đang chọn, YYYY-MM-DD. */
  value: string | null;
  /** Ngày sớm nhất được chọn, YYYY-MM-DD. */
  min?: string;
  onChange: (day: string) => void;
}

interface Props extends PickerProps {
  visible: boolean;
  title: string;
  onClose: () => void;
}

/** Bảng lịch tháng; bấm một ngày là chọn và đóng. */
export function CalendarSheet({ visible, title, onClose, ...picker }: Props) {
  return (
    <Sheet visible={visible} title={title} onClose={onClose}>
      <Calendar {...picker} />
    </Sheet>
  );
}

/** Nằm trong bảng trượt nên mỗi lần mở lại bắt đầu từ tháng của ngày đang chọn. */
function Calendar({ value, min, onChange }: PickerProps) {
  const { accent, onAccent, deep } = useRoleTheme();
  const now = today();
  const [month, setMonth] = useState(value ?? now);
  const canGoBack = !min || month.slice(0, 7) > min.slice(0, 7);

  return (
    <View>
      <View style={styles.head}>
        <Pressable accessibilityRole="button" accessibilityLabel="Tháng trước" accessibilityState={{ disabled: !canGoBack }} disabled={!canGoBack} onPress={() => setMonth(addMonths(month, -1))} style={[styles.arrow, !canGoBack && styles.off]}>
          <Icon name="phai" color={deep} flip />
        </Pressable>
        <AppText size={16} weight={700}>{`Tháng ${Number(month.slice(5, 7))}, ${month.slice(0, 4)}`}</AppText>
        <Pressable accessibilityRole="button" accessibilityLabel="Tháng sau" onPress={() => setMonth(addMonths(month, 1))} style={styles.arrow}>
          <Icon name="phai" color={deep} />
        </Pressable>
      </View>
      <View style={styles.grid}>
        {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((name) => (
          <View key={name} style={styles.cell}>
            <AppText size={13} color={colors.muted} align="center">
              {name}
            </AppText>
          </View>
        ))}
        {monthDays(month).map((day, index) => {
          if (!day) return <View key={`trong-${index}`} style={styles.cell} />;
          const on = day === value;
          const off = min !== undefined && day < min;
          return (
            <View key={day} style={styles.cell}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${dayLabel(day)}${day === now ? ', hôm nay' : ''}`}
                accessibilityState={{ selected: on, disabled: off }}
                disabled={off}
                onPress={() => onChange(day)}
                style={[styles.day, day === now && { borderColor: accent }, on && { backgroundColor: accent }, off && styles.off]}>
                <AppText size={15} weight={on || day === now ? 700 : 400} color={on ? onAccent : colors.text}>
                  {Number(day.slice(8))}
                </AppText>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  arrow: { width: rs(44), height: rs(44), alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: `${100 / 7}%`, padding: rs(2) },
  day: { height: rs(44), borderRadius: rs(8), borderWidth: 1.2, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' },
  off: { opacity: 0.35 },
});

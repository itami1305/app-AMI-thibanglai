import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import type { Dashboard } from '@/api/teacher';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { colors, rs } from '@/theme';
import { number } from '@/utils/format';

export function SummaryCard({ dashboard: { teacher, stats } }: { dashboard: Dashboard }) {
  const items = [
    { label: 'Ca dạy hôm nay', value: `${stats.today_done}/${stats.today_total}` },
    { label: 'Giờ dạy tháng này', value: `${number(stats.month_hours)}h` },
    { label: 'Học viên active', value: String(stats.active_students) },
  ];
  return (
    <Card style={styles.card}>
      <View>
        <AppText size={18} weight={700} color={colors.strong}>
          Chào {teacher.name}
        </AppText>
        <AppText>
          Xe phụ trách:{' '}
          <AppText weight={700}>{teacher.vehicle_plate ?? 'chưa khai'}</AppText>
          {teacher.vehicle_type ? ` (${teacher.vehicle_type})` : ''}
        </AppText>
      </View>
      <LinearGradient colors={['#d03638', '#d33d3e']} style={styles.stats}>
        {items.map(({ label, value }, index) => (
          <View key={label} style={[styles.stat, index > 0 && styles.divider]}>
            <AppText size={12} color={colors.white} align="center">
              {label}
            </AppText>
            <AppText size={18.5} weight={700} color={colors.white}>
              {value}
            </AppText>
          </View>
        ))}
      </LinearGradient>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: rs(11) },
  stats: { flexDirection: 'row', borderRadius: rs(8), paddingVertical: rs(9), minHeight: rs(64) },
  stat: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: rs(3) },
  divider: { borderLeftWidth: 1, borderLeftColor: '#e27a7a' },
});

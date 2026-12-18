import { StyleSheet, View } from 'react-native';

import type { ReviewSummary } from '@/api/teacher';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { ProgressBar } from '@/components/ui/progress';
import { Stars } from '@/components/ui/stars';
import { colors, rs } from '@/theme';
import { number } from '@/utils/format';

export function RatingCard({ average, count, distribution }: Pick<ReviewSummary, 'average' | 'count' | 'distribution'>) {
  return (
    <Card style={styles.card}>
      <View style={styles.score}>
        <AppText size={40} weight={700}>
          {average === null ? '—' : number(average)}
        </AppText>
        <Stars value={Math.round(average ?? 0)} />
        <AppText size={13} color={colors.muted}>
          {count} đánh giá
        </AppText>
      </View>
      <View style={styles.bars}>
        {distribution.map((item) => (
          <View key={item.stars} style={styles.row}>
            <AppText size={13} style={styles.label}>
              {item.stars} sao
            </AppText>
            <View style={styles.bar}>
              <ProgressBar percent={(item.count / Math.max(1, count)) * 100} color="#e39a00" label={`${item.stars} sao`} />
            </View>
            <AppText size={13} align="right" style={styles.count}>
              {item.count}
            </AppText>
          </View>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: rs(16) },
  score: { alignItems: 'center' },
  bars: { flex: 1, gap: rs(4) },
  row: { flexDirection: 'row', alignItems: 'center', gap: rs(7) },
  label: { width: rs(38) },
  bar: { flex: 1 },
  count: { width: rs(22) },
});

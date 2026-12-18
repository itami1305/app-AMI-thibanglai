import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { StudentHome } from '@/api/student';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { ProgressBar, Ring } from '@/components/ui/progress';
import { colors, rs } from '@/theme';
import { partValue, requiredParts } from '@/utils/progress';

export function ProgressCard({ home }: { home: StudentHome }) {
  const [expanded, setExpanded] = useState(false);
  const course = [home.license_class && `Hạng ${home.license_class}`, home.course_code && `Khóa ${home.course_code}`].filter(Boolean).join(' - ');
  const parts = requiredParts(home.progress.parts);

  return (
    <Card style={styles.card}>
      <View>
        <AppText size={18} weight={700} color={colors.strong}>
          Chào bạn, {home.name}
        </AppText>
        <AppText color="#484e56">{course || 'Chưa ghi danh khóa học'}</AppText>
      </View>

      <Pressable style={styles.row} onPress={() => setExpanded((v) => !v)} accessibilityRole="button" accessibilityLabel={expanded ? 'Thu gọn tiến độ' : 'Mở rộng tiến độ'} accessibilityState={{ expanded }}>
        <Ring percent={home.progress.percent} size={40} stroke={5.5} showLabel={false} />
        <View style={styles.main}>
          <AppText size={17} weight={700} color={colors.strong}>
            {home.progress.percent}% Hoàn thành khóa học
          </AppText>
          {!expanded && <AppText size={12} color="#888">{parts.length} chỉ tiêu · Nhấn để xem</AppText>}
          {expanded && <ProgressBar percent={home.progress.percent} label="Hoàn thành khóa học" />}
        </View>
        <Icon name={expanded ? 'len' : 'xuong'} size={16} color={colors.muted} />
      </Pressable>

      {expanded && parts.length > 0 && (
        <View style={styles.parts}>
          {parts.map((part) => (
            <LinearGradient key={part.key} colors={['#fafcfe', '#f0f5fb']} style={styles.part}>
              <AppText size={13} weight={500} numberOfLines={2}>
                {part.label}
              </AppText>
              <AppText size={13.4} weight={700} numberOfLines={1}>
                {partValue(part)}
              </AppText>
            </LinearGradient>
          ))}
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: rs(11), paddingHorizontal: rs(15) },
  row: { flexDirection: 'row', alignItems: 'center', gap: rs(11) },
  main: { flex: 1, gap: rs(5) },
  parts: { gap: rs(7) },
  part: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: rs(12), paddingVertical: rs(9), borderRadius: rs(8), borderWidth: 1, borderColor: colors.border, gap: rs(8) },
});

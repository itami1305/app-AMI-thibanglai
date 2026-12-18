import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { MyStudent } from '@/api/teacher';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { ProgressBar } from '@/components/ui/progress';
import { cardShadow, colors, rs, useRoleTheme } from '@/theme';
import { initial } from '@/utils/format';
import { partValue, volumeTone } from '@/utils/progress';

/** Học viên; bấm để xem từng phần tiến độ. */
export function StudentRow({ student }: { student: MyStudent }) {
  const { light, deep } = useRoleTheme();
  const [open, setOpen] = useState(false);
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => setOpen(!open)} style={styles.card}>
      <View style={styles.row}>
        <View style={[styles.avatar, { backgroundColor: light }]}>
          <AppText size={16} weight={700} color={deep}>
            {initial(student.name)}
          </AppText>
        </View>
        <View style={styles.main}>
          <AppText size={15} weight={600}>
            {student.name}
          </AppText>
          <AppText size={13} color={colors.muted}>
            {[student.license_class && `Hạng ${student.license_class}`, student.course_code].filter(Boolean).join(' • ') || 'Chưa có khóa'}
          </AppText>
        </View>
        <View style={styles.summary}>
          <AppText size={17} weight={700} align="right">
            {student.percent}%
          </AppText>
          <Badge label={student.state_label} tone={volumeTone(student.state)} />
        </View>
      </View>
      {open
        ? student.parts.map((part) => (
            <View key={part.key} style={styles.part}>
              <View style={styles.row}>
                <AppText style={styles.main}>{part.label}</AppText>
                <AppText weight={600}>{partValue(part)}</AppText>
              </View>
              {part.percent === null ? null : <ProgressBar percent={part.percent} label={part.label} />}
            </View>
          ))
        : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { minHeight: rs(60), borderRadius: rs(9), backgroundColor: colors.white, padding: rs(11), gap: rs(10), ...cardShadow },
  row: { flexDirection: 'row', alignItems: 'center', gap: rs(11) },
  avatar: { width: rs(38), height: rs(38), borderRadius: rs(8), alignItems: 'center', justifyContent: 'center' },
  main: { flex: 1 },
  summary: { alignItems: 'flex-end', gap: rs(3) },
  part: { gap: rs(4) },
});

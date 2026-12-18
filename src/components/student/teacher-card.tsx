import { StyleSheet, View } from 'react-native';

import type { TrainingSession } from '@/api/types';
import { AppText } from '@/components/ui/app-text';
import { Section } from '@/components/ui/card';
import { IconLine } from '@/components/ui/icon-line';
import { Stars } from '@/components/ui/stars';
import { colors, rs, useRoleTheme } from '@/theme';
import { initial, number } from '@/utils/format';

/** Giáo viên và thông tin ca học. */
export function TeacherCard({ session }: { session: TrainingSession }) {
  const theme = useRoleTheme();
  const { teacher } = session;
  if (!teacher) return null;
  return (
    <Section title="Giáo viên & xe" style={styles.card}>
      <View style={styles.row}>
        <View style={[styles.avatar, { backgroundColor: theme.light }]}>
          <AppText size={24} weight={700} color={theme.deep}>
            {initial(teacher.name)}
          </AppText>
        </View>
        <View style={styles.main}>
          <AppText size={16} weight={700}>
            {teacher.name}
          </AppText>
          {teacher.rating?.average ? (
            <View style={styles.rating}>
              <Stars value={Math.round(teacher.rating.average)} size={15} />
              <AppText size={13}>{`${number(teacher.rating.average)} (${teacher.rating.count} đánh giá)`}</AppText>
            </View>
          ) : teacher.rating ? (
            <AppText size={13} color={colors.muted}>
              Chưa có đánh giá
            </AppText>
          ) : null}
        </View>
      </View>
      {teacher.vehicle_plate ? <IconLine icon="xe" text={[teacher.vehicle_plate, teacher.vehicle_type].filter(Boolean).join(' • ')} /> : null}
      <IconLine icon="sach" text={[session.type_label, session.content].filter(Boolean).join(': ')} />
      <IconLine icon="ghim" text={session.location} />
      <IconLine icon="dongho" text={`Được hủy trước giờ học ${session.cancel_hours} tiếng`} />
    </Section>
  );
}

const styles = StyleSheet.create({
  card: { gap: rs(9) },
  row: { flexDirection: 'row', alignItems: 'center', gap: rs(12) },
  avatar: { width: rs(56), height: rs(56), borderRadius: rs(9), alignItems: 'center', justifyContent: 'center' },
  main: { flex: 1 },
  rating: { flexDirection: 'row', alignItems: 'center', gap: rs(6) },
});

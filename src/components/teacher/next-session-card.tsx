import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import type { TeacherSession } from '@/api/teacher';
import { AppText } from '@/components/ui/app-text';
import { colors, rs } from '@/theme';
import { timeRange } from '@/utils/format';
import { activeBookings } from '@/utils/sessions';

export function NextSessionCard({ session }: { session: TeacherSession }) {
  const bookings = activeBookings(session);
  return (
    <Pressable accessibilityRole="button" onPress={() => router.push(`/teacher/sessions/${session.id}`)} style={styles.card}>
      <View style={styles.bar} />
      <View style={styles.main}>
        <AppText size={16.4} weight={600}>
          {timeRange(session.starts_at, session.ends_at)}
        </AppText>
        {bookings.length === 0 ? <AppText color={colors.muted}>{`Chưa có học viên | ${session.type_label}`}</AppText> : null}
        {bookings.length > 5 ? <AppText>{`${bookings.length} học viên | ${session.type_label}`}</AppText> : null}
        {(bookings.length > 5 ? [] : bookings).map(({ id, student, status_label }) => (
          <AppText key={id}>{`HV: ${student.name}${student.license_class ? ` (${student.license_class})` : ''} | ${status_label}`}</AppText>
        ))}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: rs(12), borderRadius: rs(10), borderWidth: 1, borderColor: '#d5d9e2', backgroundColor: colors.white, padding: rs(12) },
  bar: { width: rs(3.2), borderRadius: rs(2), backgroundColor: '#d5d9e1' },
  main: { flex: 1, gap: rs(2) },
});

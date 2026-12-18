import { LinearGradient } from 'expo-linear-gradient';
import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import type { TrainingSession } from '@/api/types';
import { AppText } from '@/components/ui/app-text';
import { cardShadow, rs } from '@/theme';
import { dayLabel, timeRange } from '@/utils/format';

/** Thẻ kem viền vàng của buổi học sắp tới. */
export function SessionTicket({ session, children }: PropsWithChildren<{ session: TrainingSession }>) {
  const { teacher } = session;
  const vehicle = [teacher?.vehicle_plate && `Xe: ${teacher.vehicle_plate}`, session.location].filter(Boolean).join(' | ');
  return (
    <View style={styles.outer}>
      <LinearGradient colors={['#fff9ea', '#fff5df', '#fffaec']} style={styles.inner}>
        <AppText size={16.4} weight={700} color="#0f0f08">
          {`${timeRange(session.starts_at, session.ends_at)} (${dayLabel(session.starts_at)})`}
        </AppText>
        <AppText color="#0f0f08">Nội dung: {[session.type_label, session.content].filter(Boolean).join(', ')}</AppText>
        {teacher ? <AppText color="#0f0f08">Giáo viên: {teacher.name}</AppText> : null}
        <AppText color="#0f0f08">{vehicle}</AppText>
        {children ? <View style={styles.actions}>{children}</View> : null}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: { backgroundColor: '#f8b01f', borderRadius: rs(11), paddingLeft: rs(7), padding: 1, ...cardShadow },
  inner: { borderRadius: rs(10), paddingVertical: rs(12), paddingHorizontal: rs(13), gap: rs(2) },
  actions: { marginTop: rs(7), gap: rs(8) },
});

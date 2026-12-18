import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { teacherApi, type TeacherSession } from '@/api/teacher';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/card';
import { ConfirmSheet } from '@/components/ui/confirm-sheet';
import { useAction } from '@/hooks/use-action';
import { colors, rs } from '@/theme';
import { timeRange } from '@/utils/format';
import { activeBookings } from '@/utils/sessions';

const icons = {
  time: require('@assets/images/gv1-gio.webp'),
  student: require('@assets/images/gv1-hv.webp'),
  place: require('@assets/images/gv1-ghim.webp'),
} as const;

function Line({ icon, text, strong }: { icon: keyof typeof icons; text: string; strong?: boolean }) {
  return (
    <View style={styles.line}>
      <Image source={icons[icon]} style={styles.icon} contentFit="contain" />
      <AppText size={strong ? 16.6 : 14.5} weight={strong ? 700 : 500} color={colors.white} style={styles.text}>
        {text}
      </AppText>
    </View>
  );
}

/** Thẻ đỏ của ca đang diễn ra. */
export function CurrentSession({ session, onChanged }: { session: TeacherSession; onChanged: () => Promise<void> }) {
  const [confirming, setConfirming] = useState(false);
  const finish = useAction('kết thúc ca', teacherApi.finishSession);
  const bookings = activeBookings(session);
  const first = bookings[0];
  const unrecorded = bookings.filter((booking) => !booking.result).length;

  return (
    <>
      <Heading title="Ca dạy đang diễn ra" right={<Image source={require('@assets/images/gv1-live.webp')} style={styles.live} contentFit="contain" />} />
      <LinearGradient colors={['#d03638', '#c72628']} style={styles.card}>
        <Line icon="time" strong text={timeRange(session.starts_at, session.ends_at)} />
        <Line icon="student" text={bookings.length > 5 ? `${bookings.length} học viên` : bookings.map(({ student }) => `HV: ${student.name}${student.license_class ? ` (${student.license_class})` : ''}`).join('\n') || 'Chưa có học viên'} />
        <Line icon="place" text={`${session.type_label}${session.content ? `, ${session.content}` : ''} - ${session.location}`} />
        <View style={styles.actions}>
          <Button
            title="KẾT QUẢ BUỔI DẠY"
            variant="white"
            height={40}
            size={13.5}
            disabled={!first}
            style={styles.main}
            onPress={() => (bookings.length === 1 && first ? router.push(`/teacher/bookings/${first.id}`) : router.push(`/teacher/sessions/${session.id}`))}
          />
          <Button title="KẾT THÚC CA" variant="ghost-white" height={40} size={13.5} onPress={() => setConfirming(true)} style={styles.side} />
        </View>
      </LinearGradient>
      <ConfirmSheet
        visible={confirming}
        title="Kết thúc ca?"
        message={unrecorded > 0 ? `Còn ${unrecorded} học viên chưa ghi kết quả. Bạn vẫn ghi được sau khi kết thúc.` : 'Ca sẽ chuyển sang đã kết thúc.'}
        confirmLabel="KẾT THÚC CA"
        busy={finish.busy}
        onClose={() => setConfirming(false)}
        onConfirm={async () => {
          await finish.run(session.id);
          setConfirming(false);
          await onChanged();
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  live: { width: rs(22), height: rs(22) },
  card: { borderRadius: rs(12), padding: rs(15), gap: rs(8) },
  line: { flexDirection: 'row', alignItems: 'flex-start', gap: rs(9) },
  icon: { width: rs(19), height: rs(19), marginTop: rs(1) },
  text: { flex: 1 },
  actions: { flexDirection: 'row', gap: rs(9), marginTop: rs(5) },
  main: { flex: 19 },
  side: { flex: 13 },
});

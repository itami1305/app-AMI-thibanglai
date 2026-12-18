import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { teacherApi, type TeacherSession } from '@/api/teacher';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ConfirmSheet } from '@/components/ui/confirm-sheet';
import { LinkButton } from '@/components/ui/link-button';
import { Rows } from '@/components/ui/rows';
import { useAction } from '@/hooks/use-action';
import { colors, rs } from '@/theme';
import { timeRange } from '@/utils/format';
import { activeBookings, canCallRoll, sessionStates } from '@/utils/sessions';
import { AssignSheet } from './assign-sheet';
import { BookingRow } from './booking-row';

/** Lớp đông hơn số này thì danh sách chỉ hiện tóm tắt, mở ca mới thấy từng người. */
const SHORT_LIST = 5;

/** Một ca dạy với danh sách học viên. full: màn chi tiết, hiện đủ mọi người. */
export function SessionCard({ session, onChanged, full }: { session: TeacherSession; onChanged: () => Promise<void>; full?: boolean }) {
  const [assigning, setAssigning] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const cancel = useAction('hủy ca dạy', teacherApi.cancelSession);
  const bookings = activeBookings(session);
  const summary = !full && bookings.length > SHORT_LIST;
  const roll = canCallRoll(session);
  // Đang điểm danh cả lớp ngay bên dưới thì không lặp lại từng người.
  const listed = summary || (full && roll) ? [] : bookings;

  return (
    <Card style={styles.card}>
      <View style={styles.head}>
        <AppText size={16.4} weight={700}>
          {timeRange(session.starts_at, session.ends_at)}
        </AppText>
        <Badge label={sessionStates[session.state]} tone={session.state === 'in_progress' ? 'ok' : session.state === 'cancelled' ? 'bad' : 'none'} />
      </View>
      <AppText color={colors.muted}>{[session.type_label, session.content, session.location].filter(Boolean).join(' • ')}</AppText>
      {bookings.length === 0 ? <AppText>{session.state === 'cancelled' ? 'Ca đã hủy.' : `Chưa có học viên (tối đa ${session.capacity}).`}</AppText> : null}
      <Rows>
        {listed.map((booking) => (
          <BookingRow key={booking.id} booking={booking} onChanged={onChanged} />
        ))}
      </Rows>
      {summary || (full && roll) ? <AppText>{`${bookings.length} học viên, ${bookings.filter(({ result }) => result).length} đã có kết quả`}</AppText> : null}
      {!full && (summary || roll) ? <Button title={roll ? 'Điểm danh cả lớp' : 'Xem học viên'} height={42} size={14} onPress={() => router.push(`/teacher/sessions/${session.id}`)} /> : null}
      {session.state === 'upcoming' ? <Button title="Xếp học viên vào ca" icon="them" variant="outline" height={42} size={14} onPress={() => setAssigning(true)} /> : null}
      <AssignSheet session={session} visible={assigning} onClose={() => setAssigning(false)} onSaved={onChanged} />
      {session.state === 'upcoming' ? <LinkButton title="Hủy ca này" onPress={() => setConfirming(true)} /> : null}
      <ConfirmSheet
        visible={confirming}
        title="Hủy ca dạy?"
        message="Học viên đã đặt sẽ nhận thông báo kèm lý do."
        reasonLabel="Lý do hủy"
        confirmLabel="HỦY CA"
        busy={cancel.busy}
        onClose={() => setConfirming(false)}
        onConfirm={async (reason) => {
          await cancel.run(session.id, reason);
          setConfirming(false);
          await onChanged();
        }}
      />
    </Card>
  );
}

const styles = StyleSheet.create({ card: { gap: rs(8) }, head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' } });

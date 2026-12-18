import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { teacherApi, type TeacherSession } from '@/api/teacher';
import { Badge, bookingTone } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ConfirmSheet } from '@/components/ui/confirm-sheet';
import { DetailRow } from '@/components/ui/rows';
import { useAction } from '@/hooks/use-action';
import { rs } from '@/theme';

/** Học viên trong ca: xác nhận / từ chối khi đang chờ, ghi kết quả khi đến giờ. */
export function BookingRow({ booking, onChanged }: { booking: TeacherSession['bookings'][number]; onChanged: () => Promise<void> }) {
  const [rejecting, setRejecting] = useState(false);
  const confirm = useAction('xác nhận đặt lịch', teacherApi.confirm);
  const reject = useAction('từ chối đặt lịch', teacherApi.reject);
  const { id, student, status, status_label, result, can_record } = booking;

  return (
    <View style={styles.item}>
      <DetailRow title={student.name} detail={[student.license_class && `Hạng ${student.license_class}`, student.course_code].filter(Boolean).join(' • ')}>
        <Badge label={status_label} tone={bookingTone(status)} />
      </DetailRow>
      {status === 'pending' ? (
        <View style={styles.row}>
          <Button
            title="Xác nhận"
            height={42}
            size={14}
            busy={confirm.busy}
            style={styles.button}
            onPress={async () => {
              await confirm.run(id);
              await onChanged();
            }}
          />
          <Button title="Từ chối" variant="outline" height={42} size={14} onPress={() => setRejecting(true)} style={styles.button} />
        </View>
      ) : null}
      {can_record || result ? <Button title={result ? 'Xem kết quả' : 'Ghi kết quả'} variant={result ? 'outline' : 'primary'} height={42} size={14} onPress={() => router.push(`/teacher/bookings/${id}`)} /> : null}
      <ConfirmSheet
        visible={rejecting}
        title="Từ chối lịch đặt?"
        message={`${student.name} sẽ nhận thông báo kèm lý do.`}
        reasonLabel="Lý do từ chối"
        confirmLabel="TỪ CHỐI"
        busy={reject.busy}
        onClose={() => setRejecting(false)}
        onConfirm={async (reason) => {
          await reject.run(id, reason);
          setRejecting(false);
          await onChanged();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({ item: { gap: rs(8) }, row: { flexDirection: 'row', gap: rs(8) }, button: { flex: 1 } });

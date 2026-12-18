import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import type { TeacherBooking } from '@/api/teacher';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView, EmptyCard } from '@/components/layout/async-view';
import { BookingRow } from '@/components/teacher/booking-row';
import { ResultForm } from '@/components/teacher/result-form';
import { ResultHistory } from '@/components/teacher/result-history';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { ResultCard } from '@/components/ui/result-card';
import { Row, Rows } from '@/components/ui/rows';
import { useApi } from '@/hooks/use-api';
import { dayLabel, timeRange } from '@/utils/format';

export default function TeacherBookingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const state = useApi<TeacherBooking>(`/teacher/bookings/${id}`, 'tải buổi dạy');
  const [editing, setEditing] = useState(false);

  return (
    <AppScreen title="KẾT QUẢ BUỔI DẠY" back={{ label: 'Ca dạy', href: '/teacher/sessions' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state}>
        {(booking) => {
          const { session, student, result } = booking;
          const showForm = booking.can_record && (!result || editing);
          return (
            <>
              <Section title="Buổi dạy">
                <Rows>
                  <Row label="Học viên" value={student.name} />
                  <Row label="Thời gian" value={`${timeRange(session.starts_at, session.ends_at)}, ${dayLabel(session.starts_at)}`} />
                  <Row label="Nội dung" value={[session.type_label, session.content].filter(Boolean).join(', ')} />
                  <Row label="Địa điểm" value={session.location} />
                  {result ? null : <Row label="Trạng thái" value={booking.status_label} />}
                </Rows>
              </Section>
              {booking.status === 'pending' ? (
                <Section title="Yêu cầu đặt lịch">
                  <BookingRow booking={{ ...booking, can_record: false }} onChanged={state.reload} />
                </Section>
              ) : null}
              {booking.status === 'confirmed' && !booking.can_record ? <EmptyCard message="Ghi kết quả được từ khi ca bắt đầu." /> : null}
              {showForm ? (
                <ResultForm
                  booking={booking}
                  onSaved={async () => {
                    setEditing(false);
                    await state.reload();
                  }}
                />
              ) : null}
              {result && !showForm ? <ResultCard result={result} title="Kết quả" /> : null}
              {result && booking.can_record ? <Button title={editing ? 'Thôi sửa' : 'SỬA KẾT QUẢ'} variant="outline" onPress={() => setEditing(!editing)} /> : null}
              {booking.history.length > 1 ? <ResultHistory items={booking.history} /> : null}
            </>
          );
        }}
      </AsyncView>
    </AppScreen>
  );
}

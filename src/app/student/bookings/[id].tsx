import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { studentApi, type Booking } from '@/api/student';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { BookingSummary } from '@/components/student/booking-summary';
import { ReviewForm } from '@/components/student/review-form';
import { ReviewView } from '@/components/student/review-view';
import { Button } from '@/components/ui/button';
import { ConfirmSheet } from '@/components/ui/confirm-sheet';
import { ResultCard } from '@/components/ui/result-card';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { callPhone, openMap } from '@/utils/links';

export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const state = useApi<Booking>(`/student/bookings/${id}`, 'tải buổi học');
  const [confirming, setConfirming] = useState(false);
  const cancel = useAction('hủy buổi học', studentApi.cancelBooking);

  return (
    <AppScreen title="CHI TIẾT BUỔI HỌC" back={{ label: 'Buổi học của tôi', href: '/student/bookings' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state}>
        {(booking) => {
          const phone = booking.session.teacher?.phone;
          return (
            <>
              <BookingSummary booking={booking} />
              <Button title="Chỉ đường" icon="ghim" onPress={() => openMap(booking.session.location)} />
              {phone ? <Button title="Gọi giáo viên" icon="goi" variant="outline" onPress={() => callPhone(phone)} /> : null}
              {booking.result ? <ResultCard result={booking.result} title="Kết quả buổi học" /> : null}
              {booking.can_review ? <ReviewForm bookingId={booking.id} onSaved={state.reload} /> : null}
              {booking.review ? <ReviewView review={booking.review} /> : null}
              {booking.can_cancel ? <Button title="Hủy buổi học" variant="outline" onPress={() => setConfirming(true)} /> : null}
              <ConfirmSheet
                visible={confirming}
                title="Hủy buổi học?"
                message="Chỗ của bạn sẽ mở lại cho học viên khác."
                confirmLabel="HỦY BUỔI HỌC"
                busy={cancel.busy}
                onClose={() => setConfirming(false)}
                onConfirm={async () => {
                  await cancel.run(booking.id);
                  setConfirming(false);
                  await state.reload();
                }}
              />
            </>
          );
        }}
      </AsyncView>
    </AppScreen>
  );
}

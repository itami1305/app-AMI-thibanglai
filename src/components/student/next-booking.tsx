import { router } from 'expo-router';

import type { Booking } from '@/api/student';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { colors } from '@/theme';
import { SessionTicket } from './session-ticket';

export function NextBooking({ booking, enrolled }: { booking: Booking | null; enrolled: boolean }) {
  if (!booking) {
    return (
      <Card>
        <AppText color={colors.muted}>{enrolled ? 'Bạn chưa đặt buổi học nào. Chọn "Đặt Lịch Tập Xe" để đặt.' : 'Bạn chưa ghi danh khóa học nên chưa đặt lịch được. Vui lòng liên hệ AMI.'}</AppText>
      </Card>
    );
  }
  return (
    <SessionTicket session={booking.session}>
      <Button title="Chi tiết & Chỉ đường" height={36} size={14.3} onPress={() => router.navigate(`/student/bookings/${booking.id}`)} />
    </SessionTicket>
  );
}

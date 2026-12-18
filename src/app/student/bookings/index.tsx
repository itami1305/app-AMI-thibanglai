import { router } from 'expo-router';
import { Pressable } from 'react-native';

import type { Booking } from '@/api/student';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { Badge, bookingTone } from '@/components/ui/badge';
import { Section } from '@/components/ui/card';
import { DetailRow, Rows } from '@/components/ui/rows';
import { useApi } from '@/hooks/use-api';
import { dayLabel, timeRange } from '@/utils/format';

const isOpen = ({ status, session }: Booking) => (status === 'pending' || status === 'confirmed') && session.state !== 'finished';

function Group({ title, items }: { title: string; items: Booking[] }) {
  if (items.length === 0) return null;
  return (
    <Section title={title}>
      <Rows>
        {items.map(({ id, session, status, status_label, can_review }) => (
          <Pressable key={id} accessibilityRole="button" onPress={() => router.push(`/student/bookings/${id}`)}>
            <DetailRow title={`${timeRange(session.starts_at, session.ends_at)}, ${dayLabel(session.starts_at)}`} detail={`${session.type_label} • ${session.teacher?.name ?? ''}${can_review ? '\nChưa đánh giá' : ''}`}>
              <Badge label={status_label} tone={bookingTone(status)} />
            </DetailRow>
          </Pressable>
        ))}
      </Rows>
    </Section>
  );
}

export default function BookingsScreen() {
  const state = useApi<Booking[]>('/student/bookings', 'tải buổi học');
  return (
    <AppScreen title="BUỔI HỌC CỦA TÔI" back={{ label: 'Trang chủ', href: '/student' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state} empty={(items) => items.length === 0 && 'Bạn chưa đặt buổi học nào.'}>
        {(items) => (
          <>
            <Group title="Sắp tới" items={items.filter(isOpen)} />
            <Group title="Đã qua" items={items.filter((item) => !isOpen(item))} />
          </>
        )}
      </AsyncView>
    </AppScreen>
  );
}

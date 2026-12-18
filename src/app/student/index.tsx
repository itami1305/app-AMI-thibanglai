import { router } from 'expo-router';
import { useEffect } from 'react';

import type { StudentHome } from '@/api/student';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { HomeTiles } from '@/components/student/home-tiles';
import { NextBooking } from '@/components/student/next-booking';
import { ProgressCard } from '@/components/student/progress-card';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/card';
import { useApi } from '@/hooks/use-api';
import { setUnread } from '@/services/auth';
import { money } from '@/utils/format';

export default function StudentHomeScreen() {
  const state = useApi<StudentHome>('/student/home', 'tải trang chủ');
  const unread = state.data?.unread;

  useEffect(() => {
    if (unread !== undefined) setUnread(unread);
  }, [unread]);

  return (
    <AppScreen title="HỌC VIÊN - TIẾN ĐỘ" refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state}>
        {(home) => (
          <>
            <ProgressCard home={home} />
            <Heading title="Buổi học sắp tới" />
            <NextBooking booking={home.next_booking} enrolled={home.enrolled} />
            <HomeTiles />
            <Button title="Buổi học của tôi" icon="lich" variant="outline" onPress={() => router.navigate('/student/bookings')} />
            <Button title="Lịch thi & kết quả" icon="trophy" variant="outline" onPress={() => router.navigate('/student/exams')} />
            <Button title={home.debt > 0 ? `Học phí: còn ${money(home.debt)}` : 'Học phí & công nợ'} icon="the" variant="outline" onPress={() => router.navigate('/student/tuition')} />
          </>
        )}
      </AsyncView>
    </AppScreen>
  );
}

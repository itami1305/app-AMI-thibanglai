import { router } from 'expo-router';
import { useState } from 'react';

import type { TeacherSession } from '@/api/teacher';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { SessionCard } from '@/components/teacher/session-card';
import { WeekPicker } from '@/components/teacher/week-picker';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/card';
import { useApi } from '@/hooks/use-api';
import { addDays, dayLabel, isoDate, today } from '@/utils/format';

export default function TeacherSessionsScreen() {
  const now = today();
  const [first, setFirst] = useState(now);
  const [day, setDay] = useState(now);
  const state = useApi<TeacherSession[]>(`/teacher/sessions?from=${first}&days=7`, 'tải ca dạy');
  const days = Array.from({ length: 7 }, (_, index) => addDays(first, index));
  const sessions = state.data?.filter((session) => isoDate(session.starts_at) === day);

  return (
    <AppScreen title="CA DẠY HÔM NAY" back={{ label: 'Lịch dạy', href: '/teacher' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <WeekPicker
        days={days}
        value={day}
        onChange={setDay}
        marked={new Set(state.data?.filter((session) => session.state !== 'cancelled').map((session) => isoDate(session.starts_at)))}
        onMove={(step) => {
          setFirst(addDays(first, step * 7));
          setDay(addDays(day, step * 7));
        }}
      />
      <Heading title={day === now ? 'Hôm nay' : dayLabel(day)} />
      <AsyncView state={state} empty={() => sessions?.length === 0 && 'Ngày này chưa có ca dạy.'}>
        {() => sessions?.map((session) => <SessionCard key={session.id} session={session} onChanged={state.reload} />)}
      </AsyncView>
      <Button title="Khai ca mới" icon="them" onPress={() => router.navigate('/teacher/sessions/new')} />
    </AppScreen>
  );
}

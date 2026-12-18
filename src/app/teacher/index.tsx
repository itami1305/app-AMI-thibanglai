import { router } from 'expo-router';
import { useEffect } from 'react';

import type { Dashboard } from '@/api/teacher';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView, EmptyCard } from '@/components/layout/async-view';
import { CurrentSession } from '@/components/teacher/current-session';
import { NextSessionCard } from '@/components/teacher/next-session-card';
import { SummaryCard } from '@/components/teacher/summary-card';
import { TaskList } from '@/components/teacher/task-list';
import { TeacherTiles } from '@/components/teacher/teacher-tiles';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/card';
import { useApi } from '@/hooks/use-api';
import { setUnread } from '@/services/auth';

export default function TeacherHomeScreen() {
  const state = useApi<Dashboard>('/teacher/dashboard', 'tải lịch dạy');
  const unread = state.data?.unread;

  useEffect(() => {
    if (unread !== undefined) setUnread(unread);
  }, [unread]);

  return (
    <AppScreen title="GIÁO VIÊN - LỊCH DẠY" refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state}>
        {(dashboard) => {
          const current = dashboard.sessions.filter((session) => session.state === 'in_progress');
          const next = dashboard.sessions.filter((session) => session.state === 'upcoming');
          return (
            <>
              <SummaryCard dashboard={dashboard} />
              {current.map((session) => (
                <CurrentSession key={session.id} session={session} onChanged={state.reload} />
              ))}
              <TaskList tasks={dashboard.tasks} />
              <Heading title="Lịch dạy tiếp theo (hôm nay)" />
              {next.length > 0 ? next.map((session) => <NextSessionCard key={session.id} session={session} />) : <EmptyCard message="Hôm nay không còn ca nào." />}
              <TeacherTiles />
              <Button title="Khai ca mới" icon="them" onPress={() => router.navigate('/teacher/sessions/new')} />
            </>
          );
        }}
      </AsyncView>
    </AppScreen>
  );
}

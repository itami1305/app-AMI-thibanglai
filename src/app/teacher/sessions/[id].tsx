import { useLocalSearchParams } from 'expo-router';

import type { TeacherSession } from '@/api/teacher';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { AttendanceForm } from '@/components/teacher/attendance-form';
import { SessionCard } from '@/components/teacher/session-card';
import { Heading } from '@/components/ui/card';
import { useApi } from '@/hooks/use-api';
import { dayLabel } from '@/utils/format';
import { canCallRoll } from '@/utils/sessions';

/** Một ca: xếp học viên, xác nhận, điểm danh cả lớp hoặc ghi kết quả từng người. */
export default function TeacherSessionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const state = useApi<TeacherSession>(`/teacher/sessions/${id}`, 'tải ca dạy');
  return (
    <AppScreen title="CHI TIẾT CA DẠY" back={{ label: 'Ca dạy', href: '/teacher/sessions' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state}>
        {(session) => (
          <>
            <Heading title={dayLabel(session.starts_at)} />
            <SessionCard session={session} onChanged={state.reload} full />
            {canCallRoll(session) ? <AttendanceForm key={session.id} session={session} onSaved={state.reload} /> : null}
          </>
        )}
      </AsyncView>
    </AppScreen>
  );
}

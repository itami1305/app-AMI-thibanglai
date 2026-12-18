import { router, useLocalSearchParams } from 'expo-router';

import type { SessionStudent, TeacherProfile } from '@/api/teacher';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { SessionForm } from '@/components/teacher/session-form';
import { useApi } from '@/hooks/use-api';

/** Mở với ?type=theory (từ Việc cần làm) thì chọn sẵn học viên chưa có lịch lý thuyết. */
export default function NewSessionScreen() {
  const theory = useLocalSearchParams<{ type?: string }>().type === 'theory';
  const profile = useApi<TeacherProfile>('/teacher/profile', 'tải hồ sơ giáo viên');
  const students = useApi<SessionStudent[]>('/teacher/session-students', 'tải học viên để xếp lịch');
  return (
    <AppScreen title={theory ? 'XẾP LỚP LÝ THUYẾT' : 'KHAI CA MỚI'} back={{ label: 'Ca dạy', href: '/teacher/sessions' }}>
      <AsyncView state={profile}>
        {({ teacher }) => (
          <AsyncView state={students}>
            {(items) => <SessionForm key={String(theory)} theory={theory} students={items} defaultLocation={teacher.training_ground ?? ''} onSaved={(id) => router.replace(`/teacher/sessions/${id}`)} />}
          </AsyncView>
        )}
      </AsyncView>
    </AppScreen>
  );
}

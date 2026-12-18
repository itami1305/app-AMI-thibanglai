import type { SchoolTeacher } from '@/api/manager';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { SchoolTeacherCard } from '@/components/manager/teacher-card';
import { useApi } from '@/hooks/use-api';

export default function SchoolTeachersScreen() {
  const state = useApi<SchoolTeacher[]>('/teacher/school/teachers', 'tải giáo viên của trường');
  return (
    <AppScreen title="GIÁO VIÊN CỦA TRƯỜNG" back={{ label: 'Trường', href: '/teacher/school' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state} empty={(items) => items.length === 0 && 'Trường chưa có giáo viên nào khác.'}>
        {(items) => items.map((teacher) => <SchoolTeacherCard key={teacher.id} teacher={teacher} onChanged={state.reload} />)}
      </AsyncView>
    </AppScreen>
  );
}

import type { SchoolStudent } from '@/api/manager';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { SchoolStudentCard } from '@/components/manager/student-card';
import { Heading } from '@/components/ui/card';
import { Hint } from '@/components/ui/hint';
import { useApi } from '@/hooks/use-api';

const waiting = (student: SchoolStudent) => student.missing.length > 0 || student.needs_theory;

/** Học viên AMI đã ghi danh vào trường; người còn việc phải làm đứng trước. */
export default function SchoolStudentsScreen() {
  const state = useApi<SchoolStudent[]>('/teacher/school/students', 'tải học viên của trường');
  return (
    <AppScreen title="HỌC VIÊN CỦA TRƯỜNG" back={{ label: 'Trường', href: '/teacher/school' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state} empty={(items) => items.length === 0 && 'Trường chưa có học viên. Khi AMI ghi danh học viên vào trường, bạn sẽ nhận thông báo.'}>
        {(items) =>
          [
            { title: 'Cần xử lý', list: items.filter(waiting) },
            { title: 'Đã xếp xong', list: items.filter((student) => !waiting(student)) },
          ]
            .filter(({ list }) => list.length > 0)
            .map(({ title, list }) => [
              <Heading key={title} title={`${title} (${list.length})`} />,
              ...list.map((student) => <SchoolStudentCard key={student.id} student={student} onChanged={state.reload} />),
            ])
        }
      </AsyncView>
      <Hint>Cần đổi trường, đổi hạng hoặc học viên nghỉ học thì liên hệ AMI.</Hint>
    </AppScreen>
  );
}

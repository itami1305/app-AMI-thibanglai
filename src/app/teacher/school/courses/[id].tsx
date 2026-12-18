import { router, useLocalSearchParams } from 'expo-router';

import type { Course, School } from '@/api/manager';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView, EmptyCard } from '@/components/layout/async-view';
import { CourseForm } from '@/components/manager/course-form';
import { useApi } from '@/hooks/use-api';

/** Tạo khóa (id = "new") hoặc sửa khóa. */
export default function CourseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const creating = id === 'new';
  const school = useApi<School>('/teacher/school', 'tải hạng của trường');
  const courses = useApi<Course[]>('/teacher/school/courses', 'tải khóa');
  return (
    <AppScreen title={creating ? 'TẠO KHÓA' : 'SỬA KHÓA'} back={{ label: 'Khóa đào tạo', href: '/teacher/school/courses' }}>
      <AsyncView state={school}>
        {(info) => (
          <AsyncView state={courses}>
            {(items) => {
              const course = items.find((item) => String(item.id) === id);
              if (!creating && !course) return <EmptyCard message="Không tìm thấy khóa này." />;
              return <CourseForm key={id} course={course} school={info} courses={items} onSaved={() => router.dismissTo('/teacher/school/courses')} />;
            }}
          </AsyncView>
        )}
      </AsyncView>
    </AppScreen>
  );
}

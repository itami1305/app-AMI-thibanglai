import { router } from 'expo-router';

import type { School } from '@/api/manager';
import { Button } from '@/components/ui/button';

/** Các nút quản lý trường, chỉ dành cho giáo viên điều hành. */
export function SchoolActions({ school }: { school: School }) {
  return (
    <>
      <Button title={`Học viên (${school.students} đang học)`} icon="nguoi" onPress={() => router.push('/teacher/school/students')} />
      <Button title={`Khóa đào tạo (${school.open_courses} đang nhận)`} icon="sach" onPress={() => router.push('/teacher/school/courses')} />
      <Button title={school.pending_teachers > 0 ? `Giáo viên (${school.pending_teachers} chờ duyệt)` : 'Giáo viên'} icon="nguoi" onPress={() => router.push('/teacher/school/teachers')} />
      <Button title="Sửa thông tin trường" icon="sua" variant="outline" onPress={() => router.push('/teacher/school/edit')} />
    </>
  );
}

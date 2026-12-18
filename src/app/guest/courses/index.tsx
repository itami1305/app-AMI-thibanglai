import { router } from 'expo-router';

import type { Course } from '@/api/guest';
import { CourseCard } from '@/components/guest/course-card';
import { GuestScreen } from '@/components/guest/guest-screen';
import { PageTitle } from '@/components/guest/page-title';
import { AsyncView } from '@/components/layout/async-view';
import { useApi } from '@/hooks/use-api';
import { colors } from '@/theme';

export default function GuestCoursesScreen() {
  const state = useApi<Course[]>('/guest/courses', 'tải danh sách khóa học');
  return (
    <GuestScreen background={colors.white} refreshing={state.refreshing} onRefresh={state.refresh}>
      <PageTitle align="center" pill kicker="Bảng giá ưu đãi 2026" title="Các Khóa Đào Tạo Lái Xe Tại AMI" text="Hỗ trợ trả góp học phí 0% lãi suất – Chia làm 2 đến 3 đợt đóng linh hoạt." />
      <AsyncView state={state} empty={(courses) => courses.length === 0 && 'Chưa có khóa học đang mở.'}>
        {(courses) => courses.map((course) => <CourseCard key={course.slug} course={course} onPress={() => router.navigate({ pathname: '/guest/courses/[slug]', params: { slug: course.slug } })} />)}
      </AsyncView>
    </GuestScreen>
  );
}

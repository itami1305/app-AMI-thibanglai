import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import type { Course } from '@/api/manager';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { IconLine } from '@/components/ui/icon-line';
import { useApi } from '@/hooks/use-api';
import { colors, rs } from '@/theme';
import { courseSummary, reportStatus } from '@/utils/course-form';
import { fullDate } from '@/utils/format';

export default function CoursesScreen() {
  const state = useApi<Course[]>('/teacher/school/courses', 'tải danh sách khóa');
  return (
    <AppScreen title="KHÓA ĐÀO TẠO" back={{ label: 'Trường', href: '/teacher/school' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <Button title="Tạo khóa mới" icon="them" onPress={() => router.push('/teacher/school/courses/new')} />
      <AsyncView state={state} empty={(items) => items.length === 0 && 'Trường chưa có khóa nào. Tạo khóa để AMI xếp học viên.'}>
        {(items) =>
          items.map((course) => (
            <Section key={course.id} title={course.code} style={styles.card} right={<Badge label={course.status_label} tone={course.status === 'studying' ? 'ok' : 'none'} />}>
              {course.name ? <AppText weight={600}>{course.name}</AppText> : null}
              <IconLine icon="lich" text={`Khai giảng ${fullDate(course.starts_on)}${course.ends_on ? `, bế giảng ${fullDate(course.ends_on)}` : ''}`} />
              <AppText color={colors.muted}>{courseSummary(course)}</AppText>
              <AppText color={colors.muted}>{reportStatus(course)}</AppText>
              <Button title="Sửa khóa" variant="outline" onPress={() => router.push(`/teacher/school/courses/${course.id}`)} />
            </Section>
          ))
        }
      </AsyncView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({ card: { gap: rs(8) } });

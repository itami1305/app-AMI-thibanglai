import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import type { Course } from '@/api/guest';
import { BackLink } from '@/components/guest/back-link';
import { GuestScreen } from '@/components/guest/guest-screen';
import { LeadSheet, type LeadTarget } from '@/components/guest/lead-sheet';
import { PackageCard } from '@/components/guest/package-card';
import { PageTitle } from '@/components/guest/page-title';
import { AsyncView } from '@/components/layout/async-view';
import { AppText } from '@/components/ui/app-text';
import { useApi } from '@/hooks/use-api';
import { colors, rs, useRoleTheme } from '@/theme';

export default function GuestCourseScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { accent } = useRoleTheme();
  const state = useApi<Course[]>('/guest/courses', 'tải khóa học');
  const [lead, setLead] = useState<LeadTarget | null>(null);
  const find = (courses: Course[]) => courses.find((item) => item.slug === slug);
  const register = (course: Course, name: string) =>
    setLead({ title: 'Đăng Ký Khóa Học', subtitle: `${course.name} · Gói ${name}`, submitLabel: 'Xác Nhận Đăng Ký Ngay', extra: { course: course.name, package: `Gói ${name}`.slice(0, 50) } });

  return (
    <GuestScreen background={colors.white} refreshing={state.refreshing} onRefresh={state.refresh}>
      <BackLink title="Chọn khóa học khác" onPress={() => router.dismissTo('/guest/courses')} />
      <AsyncView state={state} empty={(courses) => !find(courses) && 'Khóa học này không còn mở. Hãy chọn khóa học khác.'}>
        {(courses) => {
          const course = find(courses)!;
          return (
            <>
              <PageTitle title={`Chọn gói học hạng ${course.code}`} text={course.description} />
              <AppText size={13.5} color={colors.muted}>
                Gói sau bao gồm toàn bộ quyền lợi của gói trước, cộng thêm đặc quyền riêng.
              </AppText>
              {course.packages.length > 1 ? (
                <AppText size={13.5} weight={600} align="center" color={accent}>{`Vuốt ngang để so sánh ${course.packages.length} gói →`}</AppText>
              ) : null}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.packages}>
                {course.packages.map((item, index) => (
                  <PackageCard key={item.code} item={item} first={index === 0} onPress={() => register(course, item.name)} />
                ))}
              </ScrollView>
              <AppText size={12} color={colors.faint}>
                Giá và quyền lợi minh họa; vui lòng xác nhận với tư vấn viên trước khi đăng ký.
              </AppText>
            </>
          );
        }}
      </AsyncView>
      <LeadSheet target={lead} onClose={() => setLead(null)} />
    </GuestScreen>
  );
}

const styles = StyleSheet.create({ scroll: { marginHorizontal: rs(-16), flexGrow: 0 }, packages: { gap: rs(14), paddingHorizontal: rs(16), paddingBottom: rs(8) } });

import { router } from 'expo-router';

import type { ExamEvent } from '@/api/types';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { ExamEventCard } from '@/components/teacher/exam-event-card';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { useApi } from '@/hooks/use-api';
import { colors } from '@/theme';

export default function TeacherExamsScreen() {
  const state = useApi<ExamEvent[]>('/teacher/exams', 'tải lịch sát hạch');
  return (
    <AppScreen title="LỊCH SÁT HẠCH" back={{ label: 'Học viên', href: '/teacher/students' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state} empty={(items) => items.length === 0 && 'Chưa có kỳ sát hạch nào.'}>
        {(items) => items.map((event) => <ExamEventCard key={event.id} event={event} />)}
      </AsyncView>
      <AppText size={13} color={colors.muted}>
        Kỳ do giáo viên đề xuất cần AMI duyệt trước khi học viên nhìn thấy.
      </AppText>
      <Button title="Đề xuất kỳ sát hạch" icon="them" onPress={() => router.push('/teacher/exams/new')} />
    </AppScreen>
  );
}

import { router } from 'expo-router';
import { Pressable } from 'react-native';

import type { MockExam } from '@/api/student';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { Badge } from '@/components/ui/badge';
import { Section } from '@/components/ui/card';
import { DetailRow, Rows } from '@/components/ui/rows';
import { useApi } from '@/hooks/use-api';
import { fullDate, time } from '@/utils/format';

export default function ExamHistoryScreen() {
  const state = useApi<MockExam[]>('/student/theory/exams', 'tải lịch sử thi thử');
  return (
    <AppScreen title="LỊCH SỬ THI THỬ" back={{ label: 'Ôn tập', href: '/student/theory' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state} empty={(items) => items.length === 0 && 'Bạn chưa thi thử lần nào.'}>
        {(items) => (
          <Section title="Các lần thi">
            <Rows>
              {items.map((exam) => (
                <Pressable key={exam.id} accessibilityRole="button" onPress={() => router.push(`/student/theory/exam/${exam.id}`)}>
                  <DetailRow title={exam.score === null ? 'Chưa nộp bài' : `${exam.score}/${exam.total} câu đúng`} detail={`Hạng ${exam.license_class} • ${time(exam.started_at)} ${fullDate(exam.started_at)}${exam.critical_failed ? '\nSai câu điểm liệt' : ''}`}>
                    {exam.passed === null ? null : <Badge label={exam.passed ? 'Đạt' : 'Chưa đạt'} tone={exam.passed ? 'ok' : 'bad'} />}
                  </DetailRow>
                </Pressable>
              ))}
            </Rows>
          </Section>
        )}
      </AsyncView>
    </AppScreen>
  );
}

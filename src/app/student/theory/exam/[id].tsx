import { router, useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';

import { studentApi, type ExamPaper } from '@/api/student';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { ExamResult } from '@/components/student/exam-result';
import { ExamRunner } from '@/components/student/exam-runner';
import { useApi } from '@/hooks/use-api';
import type { Answers } from '@/hooks/use-exam-session';

export default function MockExamScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const state = useApi<ExamPaper>(`/student/theory/exams/${id}`, 'tải đề thi thử');
  const submit = useCallback((answers: Answers) => studentApi.submitExam(Number(id), answers), [id]);
  return (
    <AppScreen title="THI THỬ LÝ THUYẾT" back={{ label: 'Ôn tập', href: '/student/theory' }}>
      <AsyncView state={state}>
        {(paper) =>
          paper.exam.submitted_at ? (
            <ExamResult paper={paper} onExit={() => router.dismissTo('/student/theory')} />
          ) : (
            <ExamRunner key={paper.exam.id} paper={paper} secondsLeft={paper.exam.seconds_left} storageKey={`exam_answers_${paper.exam.id}`} submitAnswers={submit} onSubmitted={state.reload} />
          )
        }
      </AsyncView>
    </AppScreen>
  );
}

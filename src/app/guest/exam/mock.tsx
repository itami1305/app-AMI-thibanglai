import { router, useLocalSearchParams } from 'expo-router';

import { BackLink } from '@/components/guest/back-link';
import { GuestScreen } from '@/components/guest/guest-screen';
import { AsyncView } from '@/components/layout/async-view';
import { ExamResult } from '@/components/student/exam-result';
import { ExamRunner } from '@/components/student/exam-runner';
import { GUEST_ANSWERS_KEY, useGuestExam } from '@/hooks/use-guest-exam';

export default function GuestMockExamScreen() {
  const { class: code = 'B' } = useLocalSearchParams<{ class?: string }>();
  const { state, result, submitAnswers, onSubmitted, restart } = useGuestExam(code);
  const exit = () => router.dismissTo('/guest/exam');
  return (
    <GuestScreen>
      <BackLink title="Đổi hạng / hình thức" onPress={exit} />
      {result ? (
        <ExamResult paper={result} onExit={exit} onRetry={() => void restart()} />
      ) : (
        <AsyncView state={state}>
          {(paper) => <ExamRunner key={paper.ticket} paper={paper} secondsLeft={paper.exam.seconds_left} storageKey={GUEST_ANSWERS_KEY} submitAnswers={submitAnswers} onSubmitted={onSubmitted} />}
        </AsyncView>
      )}
    </GuestScreen>
  );
}

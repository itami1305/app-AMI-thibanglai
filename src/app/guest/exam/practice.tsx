import { router, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';

import { guestApi } from '@/api/guest';
import { BackLink } from '@/components/guest/back-link';
import { GuestScreen } from '@/components/guest/guest-screen';
import { PracticeRunner } from '@/components/student/practice-runner';
import { usePractice, type PracticeSource } from '@/hooks/use-practice';

export default function GuestPracticeScreen() {
  const { class: code = 'B', filter = 'all', title = 'Ôn tập', chapter } = useLocalSearchParams<{ class?: string; filter?: string; title?: string; chapter?: string }>();
  const source = useMemo<PracticeSource>(() => ({ questions: (query) => guestApi.questions(code, query), answer: (number, choice) => guestApi.answer(code, number, choice) }), [code]);
  const practice = usePractice(filter, chapter, source);
  const exit = () => router.dismissTo('/guest/exam');
  return (
    <GuestScreen>
      <BackLink title="Đổi hạng / hình thức" onPress={exit} />
      <PracticeRunner practice={practice} title={title} onExit={exit} />
    </GuestScreen>
  );
}

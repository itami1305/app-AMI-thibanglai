import { router, useLocalSearchParams } from 'expo-router';

import { AppScreen } from '@/components/layout/app-screen';
import { PracticeRunner } from '@/components/student/practice-runner';
import { usePractice } from '@/hooks/use-practice';

export default function PracticeScreen() {
  const { filter = 'all', title = 'Ôn tập', chapter } = useLocalSearchParams<{ filter?: string; title?: string; chapter?: string }>();
  const practice = usePractice(filter, chapter);
  return (
    <AppScreen title="ÔN TẬP LÝ THUYẾT" back={{ label: 'Ôn tập', href: '/student/theory' }}>
      <PracticeRunner practice={practice} title={title} onExit={() => router.dismissTo('/student/theory')} />
    </AppScreen>
  );
}

import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import type { CriticalQuestion } from '@/api/guest';
import { BackLink } from '@/components/guest/back-link';
import { GuestButton } from '@/components/guest/guest-button';
import { openGuest } from '@/components/guest/guest-nav';
import { GuestScreen } from '@/components/guest/guest-screen';
import { AsyncView } from '@/components/layout/async-view';
import { QuestionCard } from '@/components/student/question-card';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { useApi } from '@/hooks/use-api';
import { colors, rs } from '@/theme';

export default function GuestCriticalQuestionScreen() {
  const { number } = useLocalSearchParams<{ number: string }>();
  const state = useApi<CriticalQuestion>(`/guest/critical-questions/${number}`, 'tải câu điểm liệt');
  const open = (next: number) => router.setParams({ number: String(next) });
  return (
    <GuestScreen>
      <BackLink title="Tất cả câu điểm liệt" onPress={() => router.dismissTo('/guest/critical')} />
      <AsyncView state={state}>
        {(question) => (
          <>
            <AppText size={13} color={colors.muted}>{`Câu điểm liệt ${question.position}/${question.total} · Điểm liệt hạng ${question.classes.join(' · ')}`}</AppText>
            <QuestionCard question={{ ...question, is_critical: true }} choice={null} correctIndex={question.correct_index} disabled onChoose={() => undefined} />
            {question.explanation ? (
              <Card style={styles.tip}>
                <AppText weight={700} color={colors.amber}>
                  Giải thích
                </AppText>
                <AppText color={colors.amber}>{question.explanation}</AppText>
              </Card>
            ) : null}
            <View style={styles.row}>
              {question.previous ? <GuestButton title={`Câu ${question.previous}`} icon="arrow-left" variant="outline" onPress={() => open(question.previous!)} style={styles.half} /> : <View style={styles.half} />}
              {question.next ? <GuestButton title={`Câu ${question.next}`} variant="dark" onPress={() => open(question.next!)} style={styles.half} /> : <View style={styles.half} />}
            </View>
            <GuestButton title="Thi thử ngay" onPress={() => openGuest('/guest/exam')} />
          </>
        )}
      </AsyncView>
    </GuestScreen>
  );
}

const styles = StyleSheet.create({ tip: { gap: rs(6), backgroundColor: colors.amberLight }, row: { flexDirection: 'row', gap: rs(10) }, half: { flex: 1 } });

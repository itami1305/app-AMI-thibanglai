import { StyleSheet, View } from 'react-native';

import { AsyncView } from '@/components/layout/async-view';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ProgressBar } from '@/components/ui/progress';
import type { usePractice } from '@/hooks/use-practice';
import { rs } from '@/theme';
import { QuestionCard } from './question-card';
import { SolutionCard } from './solution-card';

/** Một lượt ôn từng câu: câu hỏi, đáp án, kết quả cuối lượt. */
export function PracticeRunner({ practice, title, onExit }: { practice: ReturnType<typeof usePractice>; title: string; onExit: () => void }) {
  const { question, solution, position, total, correct, finished } = practice;
  return (
    <AsyncView state={practice.state} empty={() => total === 0 && 'Không có câu nào trong phần này.'}>
      {() =>
        finished ? (
          <Card style={styles.result}>
            <AppText weight={600}>{title}</AppText>
            <AppText size={46} weight={700}>{`${correct}/${total}`}</AppText>
            <AppText>Số câu trả lời đúng trong lượt này</AppText>
            <Button title="LÀM LẠI" onPress={practice.restart} style={styles.wide} />
            <Button title="Về ôn tập" variant="outline" onPress={onExit} style={styles.wide} />
          </Card>
        ) : question ? (
          <>
            <View style={styles.row}>
              <AppText weight={600}>{`Câu ${position}/${total}`}</AppText>
              <AppText weight={600}>{`Đúng: ${correct}`}</AppText>
            </View>
            <ProgressBar percent={(position / total) * 100} label="Tiến độ lượt ôn" />
            <QuestionCard question={question} choice={practice.choice} correctIndex={solution?.correct_index} disabled={practice.busy || !!solution} onChoose={practice.answer} />
            {solution ? (
              <>
                <SolutionCard solution={solution} correct={solution.is_correct} />
                <Button title={position >= total ? 'XEM KẾT QUẢ' : 'CÂU TIẾP THEO'} busy={practice.busy} onPress={practice.next} />
              </>
            ) : null}
          </>
        ) : null
      }
    </AsyncView>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  result: { alignItems: 'center', gap: rs(10) },
  wide: { alignSelf: 'stretch' },
});

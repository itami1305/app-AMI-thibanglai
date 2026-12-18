import { useState } from 'react';
import { StyleSheet } from 'react-native';

import type { ExamPaper } from '@/api/student';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { colors, rs } from '@/theme';
import { QuestionCard } from './question-card';
import { QuestionMap } from './question-map';
import { SolutionCard } from './solution-card';

export function ExamResult({ paper: { exam, questions }, onExit, onRetry }: { paper: ExamPaper; onExit: () => void; onRetry?: () => void }) {
  const [index, setIndex] = useState(() => Math.max(0, questions.findIndex((item) => item.choice !== item.correct_index)));
  const question = questions[index];
  return (
    <>
      <Card style={styles.card}>
        <AppText size={18} weight={700} color={exam.passed ? '#2a7d46' : colors.red}>
          {exam.passed ? 'ĐẠT' : 'CHƯA ĐẠT'}
        </AppText>
        <AppText size={46} weight={700}>{`${exam.score ?? 0}/${exam.total}`}</AppText>
        <AppText align="center">{`Cần đúng từ ${exam.pass_score} câu và không sai câu điểm liệt.`}</AppText>
        {exam.critical_failed ? (
          <AppText weight={600} color={colors.red}>
            Bạn sai câu điểm liệt.
          </AppText>
        ) : null}
        {onRetry ? <Button title="LÀM ĐỀ MỚI" onPress={onRetry} style={styles.wide} /> : null}
        <Button title="Về ôn tập" variant="outline" onPress={onExit} style={styles.wide} />
      </Card>
      <QuestionMap title="Xem lại bài" current={index} onSelect={setIndex} items={questions.map((item) => (item.choice === item.correct_index ? 'correct' : 'wrong'))} />
      {question && question.correct_index !== undefined ? (
        <>
          <QuestionCard question={question} choice={question.choice} correctIndex={question.correct_index} disabled onChoose={() => undefined} />
          <SolutionCard
            correct={question.choice === question.correct_index}
            solution={{ correct_index: question.correct_index, tip: question.tip ?? null, explanation: question.explanation ?? null }}
          />
        </>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({ card: { alignItems: 'center', gap: rs(8) }, wide: { alignSelf: 'stretch' } });

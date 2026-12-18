import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import type { ExamPaper } from '@/api/student';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ConfirmSheet } from '@/components/ui/confirm-sheet';
import { useExamSession, type ExamSessionOptions } from '@/hooks/use-exam-session';
import { colors, rs } from '@/theme';
import { clock } from '@/utils/format';
import { QuestionCard } from './question-card';
import { QuestionMap } from './question-map';

export function ExamRunner({ paper, ...session }: { paper: ExamPaper } & ExamSessionOptions) {
  const { answers, choose, secondsLeft, submit, busy } = useExamSession(session);
  const [index, setIndex] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const question = paper.questions[index];
  const done = paper.questions.filter(({ number }) => answers[number] !== undefined).length;
  const last = index === paper.questions.length - 1;
  if (!question) return null;

  return (
    <>
      <View style={styles.row}>
        <AppText weight={600}>{`Câu ${index + 1}/${paper.questions.length}`}</AppText>
        <AppText size={17} weight={700} color={secondsLeft < 60 ? colors.red : colors.text} accessibilityLabel={`Còn ${Math.ceil(secondsLeft / 60)} phút`}>
          {clock(secondsLeft)}
        </AppText>
      </View>
      <QuestionCard question={question} choice={answers[question.number]} disabled={busy} onChoose={(choice) => choose(question.number, choice)} />
      <View style={styles.row}>
        <Button title="Câu trước" variant="outline" disabled={index === 0} onPress={() => setIndex(index - 1)} style={styles.half} />
        <Button title={last ? 'NỘP BÀI' : 'CÂU TIẾP THEO'} busy={busy} onPress={() => (last ? setConfirming(true) : setIndex(index + 1))} style={styles.half} />
      </View>
      <QuestionMap title={`Đã làm ${done}/${paper.questions.length} câu`} current={index} onSelect={setIndex} items={paper.questions.map(({ number }) => (answers[number] === undefined ? 'empty' : 'answered'))} />
      {last ? null : <Button title="Nộp bài" variant="outline" disabled={busy} onPress={() => setConfirming(true)} />}
      <ConfirmSheet
        visible={confirming}
        title="Nộp bài?"
        message={done < paper.questions.length ? `Còn ${paper.questions.length - done} câu chưa làm. Câu bỏ trống tính là sai.` : 'Bạn đã làm hết các câu.'}
        confirmLabel="NỘP BÀI"
        busy={busy}
        onClose={() => setConfirming(false)}
        onConfirm={async () => {
          await submit();
          setConfirming(false);
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: rs(10) }, half: { flex: 1 } });

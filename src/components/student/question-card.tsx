import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import type { Question } from '@/api/student';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { fileUrl } from '@/config/env';
import { rs } from '@/theme';
import { AnswerOption } from './answer-option';

interface Props {
  question: Omit<Question, 'chapter'>;
  choice: number | null | undefined;
  /** Có giá trị thì hiện đúng / sai. */
  correctIndex?: number;
  disabled?: boolean;
  onChoose: (index: number) => void;
}

export function QuestionCard({ question, choice, correctIndex, disabled, onChoose }: Props) {
  return (
    <>
      <Card style={styles.card}>
        {question.is_critical ? (
          <View style={styles.badge}>
            <Badge label="Câu điểm liệt" tone="bad" />
          </View>
        ) : null}
        <AppText size={16} weight={600}>{`Câu ${question.number}. ${question.text}`}</AppText>
        {question.image ? <Image source={fileUrl(question.image)} style={styles.image} contentFit="contain" accessibilityLabel="Hình minh họa câu hỏi" /> : null}
      </Card>
      {question.options.map((option, index) => (
        <AnswerOption
          key={index}
          number={index + 1}
          text={option.replace(/^\s*\d+[.)]\s*/, '')}
          state={correctIndex === undefined ? (choice === index ? 'chosen' : 'idle') : index === correctIndex ? 'correct' : choice === index ? 'wrong' : 'idle'}
          disabled={disabled}
          onPress={() => onChoose(index)}
        />
      ))}
    </>
  );
}

const styles = StyleSheet.create({ card: { gap: rs(10) }, badge: { alignSelf: 'flex-start' }, image: { width: '100%', height: rs(190) } });

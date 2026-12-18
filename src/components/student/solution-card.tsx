import { StyleSheet } from 'react-native';

import type { Solution } from '@/api/student';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { colors, rs } from '@/theme';

export function SolutionCard({ solution, correct }: { solution: Solution; correct: boolean }) {
  return (
    <Card style={styles.card}>
      <AppText weight={700} color={correct ? '#2a7d46' : colors.red} accessibilityLiveRegion="polite">
        {correct ? 'Chính xác.' : `Chưa đúng. Đáp án là câu ${solution.correct_index + 1}.`}
      </AppText>
      {solution.tip ? <AppText weight={600}>{/^mẹo/i.test(solution.tip) ? solution.tip : `Mẹo: ${solution.tip}`}</AppText> : null}
      {solution.explanation ? <AppText>{solution.explanation}</AppText> : null}
    </Card>
  );
}

const styles = StyleSheet.create({ card: { gap: rs(6) } });

import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { studentApi, type TheoryOverview } from '@/api/student';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card, Section } from '@/components/ui/card';
import { ProgressBar } from '@/components/ui/progress';
import { DetailRow, Rows } from '@/components/ui/rows';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { colors, rs } from '@/theme';

export default function TheoryScreen() {
  const state = useApi<TheoryOverview>('/student/theory', 'tải phần ôn tập');
  const start = useAction('bắt đầu thi thử', studentApi.startExam);
  const practice = (filter: string, title: string, chapter?: number) => router.push({ pathname: '/student/theory/practice', params: { filter, title, ...(chapter ? { chapter } : {}) } });

  return (
    <AppScreen title="ÔN TẬP LÝ THUYẾT" refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state}>
        {({ license_class, exam, all, critical, wrong, chapters }) => (
          <>
            <Card style={styles.total}>
              <AppText size={17} weight={700}>{`Hạng ${license_class.code}: đúng ${all.correct} / ${all.total} câu`}</AppText>
              <ProgressBar percent={(all.correct / Math.max(1, all.total)) * 100} label="Câu trả lời đúng" />
              <AppText size={13.5} color={colors.muted}>{`Đã làm ${all.answered} câu • Câu điểm liệt đúng ${critical.correct}/${critical.total}`}</AppText>
            </Card>
            <Button title={all.answered > 0 && all.answered < all.total ? 'HỌC TIẾP CÂU CHƯA LÀM' : 'ÔN TẤT CẢ CÂU'} onPress={() => (all.answered < all.total ? practice('unanswered', 'Câu chưa làm') : practice('all', 'Tất cả câu'))} />
            <Button title={`Câu sai (${wrong})`} variant="outline" disabled={wrong === 0} onPress={() => practice('wrong', 'Câu sai')} />
            <Button title={`Câu điểm liệt (${critical.total})`} variant="outline" onPress={() => practice('critical', 'Câu điểm liệt')} />
            <Section title="Thi thử" style={styles.total}>
              <AppText>{`${exam.total} câu trong ${exam.minutes} phút. Đạt khi đúng từ ${exam.pass_score} câu và không sai câu điểm liệt.`}</AppText>
              <Button
                title="BẮT ĐẦU THI THỬ"
                busy={start.busy}
                onPress={async () => {
                  const result = await start.run();
                  if (result) router.push(`/student/theory/exam/${result.data.exam.id}`);
                }}
              />
              <Button title="Lịch sử thi thử" variant="outline" onPress={() => router.push('/student/theory/history')} />
            </Section>
            <Section title="Học theo chương">
              <Rows>
                {chapters.map((chapter) => (
                  <Pressable key={chapter.number} accessibilityRole="button" onPress={() => practice('all', `Chương ${chapter.number}`, chapter.number)}>
                    <DetailRow title={`${chapter.number}. ${chapter.name}`} detail={`Đã làm ${chapter.answered}/${chapter.total} • Đúng ${chapter.correct}`} />
                  </Pressable>
                ))}
              </Rows>
            </Section>
          </>
        )}
      </AsyncView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({ total: { gap: rs(9) } });

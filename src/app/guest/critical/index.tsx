import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import type { CriticalGroup } from '@/api/guest';
import { GuestButton } from '@/components/guest/guest-button';
import { openGuest } from '@/components/guest/guest-nav';
import { GuestScreen } from '@/components/guest/guest-screen';
import { PageTitle } from '@/components/guest/page-title';
import { AsyncView } from '@/components/layout/async-view';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { useApi } from '@/hooks/use-api';
import { rs, useRoleTheme } from '@/theme';

export default function GuestCriticalScreen() {
  const { accent } = useRoleTheme();
  const state = useApi<CriticalGroup[]>('/guest/critical-questions', 'tải câu điểm liệt');
  return (
    <GuestScreen refreshing={state.refreshing} onRefresh={state.refresh}>
      <PageTitle title={`${Number(state.meta.total ?? 60)} câu điểm liệt thi lý thuyết lái xe`} text="Trả lời sai hoặc bỏ trống câu điểm liệt trong đề thi là trượt ngay, dù tổng số câu đúng có đủ. Bấm vào từng câu để xem đáp án." />
      <GuestButton title="Vào thi thử" onPress={() => openGuest('/guest/exam')} style={styles.start} />
      <AsyncView state={state} empty={(groups) => groups.length === 0 && 'Chưa có câu điểm liệt.'}>
        {(groups) =>
          groups.map(({ chapter, questions }) => (
            <View key={chapter} style={styles.group}>
              <AppText accessibilityRole="header" size={17.5} weight={700}>{`${chapter} (${questions.length} câu)`}</AppText>
              <Card style={styles.card}>
                {questions.map(({ number, text }, index) => (
                  <Pressable key={number} accessibilityRole="link" onPress={() => router.navigate({ pathname: '/guest/critical/[number]', params: { number } })} style={[styles.question, index > 0 && styles.line]}>
                    <AppText size={13.5} weight={700} color={accent}>{`Câu ${number}`}</AppText>
                    <AppText size={14.5}>{text}</AppText>
                  </Pressable>
                ))}
              </Card>
            </View>
          ))
        }
      </AsyncView>
    </GuestScreen>
  );
}

const styles = StyleSheet.create({
  start: { alignSelf: 'flex-start', borderRadius: rs(30), paddingHorizontal: rs(24) },
  group: { gap: rs(12), marginTop: rs(10) },
  card: { paddingVertical: 0, paddingHorizontal: 0 },
  question: { padding: rs(16), gap: rs(4) },
  line: { borderTopWidth: 1, borderTopColor: '#f3f4f6' },
});

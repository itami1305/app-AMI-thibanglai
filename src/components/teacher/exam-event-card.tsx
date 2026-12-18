import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import type { ExamEvent } from '@/api/types';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { IconLine } from '@/components/ui/icon-line';
import { colors, rs } from '@/theme';
import { fullDate, time, weekday } from '@/utils/format';

const tones = { pending: 'wait', approved: 'ok', finished: 'none', cancelled: 'bad' } as const;

export function ExamEventCard({ event }: { event: ExamEvent }) {
  const students = event.students ?? [];
  return (
    <Section title={event.name} style={styles.card} right={<Badge label={event.status_label} tone={tones[event.status]} />}>
      <IconLine icon="lich" text={`${time(event.starts_at)}, ${weekday(event.starts_at)} ${fullDate(event.starts_at)}`} />
      <IconLine icon="ghim" text={event.location} />
      <AppText weight={600}>{`Học viên của bạn (${students.length})`}</AppText>
      <AppText color={colors.muted}>{students.map(({ name }) => name).join(', ') || 'Chưa xếp học viên nào.'}</AppText>
      {event.status === 'pending' || event.status === 'approved' ? <Button title="Xếp học viên" variant="outline" onPress={() => router.push(`/teacher/exams/${event.id}`)} /> : null}
    </Section>
  );
}

const styles = StyleSheet.create({ card: { gap: rs(8) } });

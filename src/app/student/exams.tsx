import { StyleSheet, View } from 'react-native';

import type { ExamResult } from '@/api/student';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { Badge } from '@/components/ui/badge';
import { Section } from '@/components/ui/card';
import { IconLine } from '@/components/ui/icon-line';
import { Row, Rows } from '@/components/ui/rows';
import { useApi } from '@/hooks/use-api';
import { rs } from '@/theme';
import { fullDate, time, weekday } from '@/utils/format';

export default function StudentExamsScreen() {
  const state = useApi<ExamResult[]>('/student/exams', 'tải lịch thi');
  return (
    <AppScreen title="LỊCH THI & KẾT QUẢ" back={{ label: 'Trang chủ', href: '/student' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state} empty={(items) => items.length === 0 && 'Bạn chưa được xếp lịch thi.'}>
        {(items) =>
          items.map(({ id, event, parts }) => (
            <Section key={id} title={event.name} style={styles.card} right={<Badge label={event.status_label} tone={event.status === 'finished' ? 'none' : 'ok'} />}>
              <IconLine icon="lich" text={`${time(event.starts_at)}, ${weekday(event.starts_at)} ${fullDate(event.starts_at)}`} />
              <IconLine icon="ghim" text={event.location} />
              <View style={styles.parts}>
                <Rows>
                  {parts.map(({ key, label, result }) => (
                    <Row key={key} label={label}>
                      <Badge label={result === null ? 'Chưa có kết quả' : result === 'passed' ? 'Đạt' : 'Không đạt'} tone={result === null ? 'none' : result === 'passed' ? 'ok' : 'bad'} />
                    </Row>
                  ))}
                </Rows>
              </View>
            </Section>
          ))
        }
      </AsyncView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({ card: { gap: rs(8) }, parts: { marginTop: rs(6) } });

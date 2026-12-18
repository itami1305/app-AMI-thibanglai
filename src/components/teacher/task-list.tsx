import { router, type Href } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import type { TeacherTask } from '@/api/teacher';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { Rows } from '@/components/ui/rows';
import { colors, rs } from '@/theme';

/** Việc cần làm do máy chủ gửi, kèm hướng dẫn và nút mở thẳng màn xử lý. Xử lý xong thì tự mất. */
export function TaskList({ tasks }: { tasks: TeacherTask[] }) {
  return (
    <Section title="Việc cần làm" right={tasks.length > 0 ? <Badge label={String(tasks.length)} tone="bad" /> : null}>
      {tasks.length === 0 ? <AppText color={colors.muted}>Bạn đã xử lý hết việc. Có việc mới sẽ hiện ở đây.</AppText> : null}
      <Rows>
        {tasks.map((task, index) => (
          <View key={task.key} style={styles.task}>
            <View style={styles.head}>
              <AppText weight={700} style={styles.title}>
                {task.title}
              </AppText>
              {task.urgent ? <Badge label="Cần làm ngay" tone="bad" /> : null}
            </View>
            <AppText size={13.5} color={colors.muted}>
              {task.detail}
            </AppText>
            <Button title={task.action} variant={index === 0 ? 'primary' : 'outline'} height={42} size={14} onPress={() => router.push(`/teacher/${task.link}` as Href)} />
          </View>
        ))}
      </Rows>
    </Section>
  );
}

const styles = StyleSheet.create({
  task: { gap: rs(7) },
  head: { flexDirection: 'row', alignItems: 'center', gap: rs(8) },
  title: { flex: 1 },
});

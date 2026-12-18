import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import type { SchoolStudent } from '@/api/manager';
import { theoryNote } from '@/utils/sessions';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { IconLine } from '@/components/ui/icon-line';
import { colors, rs } from '@/theme';
import { shortDate } from '@/utils/format';
import { volumeTone } from '@/utils/progress';
import { StudentSetupSheet } from './student-setup-sheet';

/** Một học viên của trường: nói rõ còn thiếu gì và có nút xử lý ngay. */
export function SchoolStudentCard({ student, onChanged }: { student: SchoolStudent; onChanged: () => Promise<void> }) {
  const [editing, setEditing] = useState(false);
  const incomplete = student.missing.length > 0;
  return (
    <Card style={styles.card}>
      <View style={styles.head}>
        <AppText size={15.5} weight={700} style={styles.name}>
          {student.name}
        </AppText>
        {student.is_new ? <Badge label="Mới" tone="wait" /> : null}
        {incomplete ? null : <Badge label={`${student.percent}% ${student.state_label}`} tone={volumeTone(student.state)} />}
      </View>
      <AppText size={13.5} color={colors.muted}>
        {[`Hạng ${student.license_class}`, student.course_code ?? 'chưa có khóa', `vào trường ${shortDate(student.enrolled_at)}`].join(' • ')}
      </AppText>
      <IconLine icon="goi" text={student.phone} />
      {incomplete ? <AppText color={colors.red}>{`Thiếu ${student.missing.join(', ')}: học viên chưa có định mức giờ học.`}</AppText> : null}
      <AppText color={student.needs_theory ? colors.red : colors.muted}>{theoryNote(student)}</AppText>
      {incomplete ? <Button title="Bổ sung ghi danh" height={42} size={14} onPress={() => setEditing(true)} /> : null}
      {student.needs_theory ? <Button title="Xếp lớp lý thuyết" variant="outline" height={42} size={14} onPress={() => router.push('/teacher/sessions/new?type=theory')} /> : null}
      <StudentSetupSheet student={student} visible={editing} onClose={() => setEditing(false)} onSaved={onChanged} />
    </Card>
  );
}

const styles = StyleSheet.create({ card: { gap: rs(8) }, head: { flexDirection: 'row', alignItems: 'center', gap: rs(6) }, name: { flex: 1 } });

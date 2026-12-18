import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { teacherApi, type TeacherSession } from '@/api/teacher';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { Choice } from '@/components/ui/choice';
import { FormFooter } from '@/components/ui/form-footer';
import { FormStack } from '@/components/ui/form-stack';
import { Hint } from '@/components/ui/hint';
import { Rows } from '@/components/ui/rows';
import { TextField } from '@/components/ui/text-field';
import { useAction } from '@/hooks/use-action';
import { colors, rs } from '@/theme';
import { number, parseNumber } from '@/utils/format';

const options = [
  { value: 'present', label: 'Có mặt' },
  { value: 'absent', label: 'Vắng' },
] as const;

/** Điểm danh một lần cho cả lớp; mặc định mọi người có mặt, chỉ bấm người vắng. */
export function AttendanceForm({ session, onSaved }: { session: TeacherSession; onSaved: () => Promise<void> }) {
  const [absent, setAbsent] = useState<number[]>([]);
  const [hours, setHours] = useState(number(session.hours));
  const [comment, setComment] = useState('');
  const save = useAction('điểm danh cả lớp', teacherApi.attendance);
  const waiting = session.bookings.filter(({ status }) => status === 'confirmed');
  const away = waiting.filter(({ id }) => absent.includes(id)).length;

  const submit = async () => {
    const value = parseNumber(hours);
    if (value === null) return save.setErrors({ hours: 'Cần nhập số giờ, ví dụ 1,5.' });
    if (await save.run(session.id, { hours: value, absent, comment: comment.trim() || null })) await onSaved();
  };

  return (
    <>
      <Section title="Điểm danh cả lớp">
        <Rows>
          {waiting.map(({ id, student }) => (
            <View key={id} style={styles.row}>
              <AppText weight={600} style={styles.name}>
                {student.name}
              </AppText>
              <View style={styles.choice}>
                <Choice
                  options={options}
                  selected={[absent.includes(id) ? 'absent' : 'present']}
                  onToggle={(value) => setAbsent((current) => (value === 'absent' ? [...new Set([...current, id])] : current.filter((item) => item !== id)))}
                  colorOf={(value) => (value === 'present' ? colors.green : '#c72628')}
                />
              </View>
            </View>
          ))}
        </Rows>
      </Section>
      <Section title="Kết quả chung">
        <FormStack>
          <TextField label="Giờ học" keyboardType="decimal-pad" value={hours} onChangeText={setHours} error={save.errors.hours} />
          <TextField label="Nhận xét (không bắt buộc)" value={comment} onChangeText={setComment} multiline maxLength={1000} error={save.errors.comment} />
          <Hint>Người có mặt được cộng số giờ này. Cần sửa riêng ai thì mở kết quả của người đó sau khi lưu.</Hint>
        </FormStack>
      </Section>
      <FormFooter errors={save.errors}>
        <Button title={`LƯU: ${waiting.length - away} CÓ MẶT, ${away} VẮNG`} busy={save.busy} onPress={submit} />
      </FormFooter>
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: rs(8) },
  name: { flex: 1 },
  choice: { width: rs(176) },
});

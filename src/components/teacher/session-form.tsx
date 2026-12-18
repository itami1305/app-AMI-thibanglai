import { useState } from 'react';

import { teacherApi, type SessionStudent } from '@/api/teacher';
import type { TrainingType } from '@/api/types';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { Choice } from '@/components/ui/choice';
import { DateField } from '@/components/ui/date-field';
import { FieldError } from '@/components/ui/field-error';
import { FormFooter } from '@/components/ui/form-footer';
import { FormCell, FormPair, FormStack } from '@/components/ui/form-stack';
import { TextField } from '@/components/ui/text-field';
import { TimeField } from '@/components/ui/time-field';
import { useAction } from '@/hooks/use-action';
import { colors } from '@/theme';
import { fullDate, today } from '@/utils/format';
import { maxSeats, validateSession, type SessionInput } from '@/utils/session-form';
import { StudentPicker } from './student-picker';

const types: { value: TrainingType; label: string }[] = [
  { value: 'yard', label: 'Sa hình' },
  { value: 'road', label: 'Đường trường' },
  { value: 'cabin', label: 'Cabin' },
  { value: 'theory', label: 'Lý thuyết' },
];

interface Props {
  /** Mở để xếp lớp lý thuyết: chọn sẵn loại buổi và học viên chưa có lịch. */
  theory: boolean;
  students: SessionStudent[];
  defaultLocation: string;
  onSaved: (id: number) => void;
}

const seats = (type: TrainingType) => (type === 'theory' ? '40' : '1');

export function SessionForm({ theory, students, defaultLocation, onSaved }: Props) {
  const [form, setForm] = useState<SessionInput>({ type: theory ? 'theory' : 'yard', student_ids: theory ? students.filter(({ needs_theory }) => needs_theory).map(({ id }) => id) : [], content: '', location: theory ? '' : defaultLocation, date: fullDate(today()), start: '', end: '', capacity: seats(theory ? 'theory' : 'yard'), cancel_hours: '12' });
  const save = useAction('khai ca dạy', teacherApi.createSession);
  const set = (key: keyof SessionInput, format?: (text: string) => string) => (text: string) => setForm((current) => ({ ...current, [key]: format ? format(text) : text }));
  const digits = (text: string) => text.replace(/\D/g, '');

  const submit = async () => {
    const { body, errors } = validateSession(form);
    if (!body) return save.setErrors(errors);
    const result = await save.run(body);
    if (result) onSaved(result.data.id);
  };

  return (
    <>
      <Section title="Loại buổi">
        <Choice options={types} selected={[form.type]} onToggle={(type) => setForm((current) => ({ ...current, type, capacity: maxSeats(type) === maxSeats(current.type) ? current.capacity : seats(type) }))} />
      </Section>
      <Section title="Thời gian & địa điểm">
        <FormStack>
          <DateField label="Ngày" min={today()} value={form.date} onChange={set('date')} error={save.errors.date} />
          <FormPair>
            <FormCell>
              <TimeField label="Bắt đầu" value={form.start} onChange={set('start')} error={save.errors.start} />
            </FormCell>
            <FormCell>
              <TimeField label="Kết thúc" placeholder="10:00" value={form.end} onChange={set('end')} error={save.errors.end} />
            </FormCell>
          </FormPair>
          <TextField label="Địa điểm" value={form.location} onChangeText={set('location')} error={save.errors.location} />
          <TextField label="Nội dung (không bắt buộc)" placeholder={form.type === 'theory' ? 'Ví dụ: Luật giao thông' : 'Ví dụ: Bài 1 - 5'} value={form.content} onChangeText={set('content')} error={save.errors.content} />
        </FormStack>
      </Section>
      <Section title={`Học viên (${form.student_ids.length} đã chọn)`}>
        <FormStack>
          <AppText size={13} color={colors.muted}>
            Người được chọn vào thẳng ca và nhận thông báo, không phải tự đặt. Có thể để trống cho học viên tự đặt.
          </AppText>
          <StudentPicker students={students} selected={form.student_ids} onChange={(ids) => setForm((current) => ({ ...current, student_ids: ids }))} />
          <FieldError message={save.errors.student_ids} />
        </FormStack>
      </Section>
      <Section title="Đặt chỗ">
        <FormStack>
          <FormPair>
            <FormCell>
              <TextField label={`Số chỗ (1-${maxSeats(form.type)})`} keyboardType="number-pad" value={form.capacity} onChangeText={set('capacity', digits)} error={save.errors.capacity} />
            </FormCell>
            <FormCell>
              <TextField label="Hủy trước (giờ)" keyboardType="number-pad" value={form.cancel_hours} onChangeText={set('cancel_hours', digits)} error={save.errors.cancel_hours} />
            </FormCell>
          </FormPair>
          <AppText size={13} color={colors.muted}>
            Học viên được tự hủy đến trước giờ học số giờ đã ghi.
          </AppText>
        </FormStack>
      </Section>
      <FormFooter errors={save.errors}>
        <Button title={form.student_ids.length > 0 ? `LƯU VÀ XẾP ${form.student_ids.length} HỌC VIÊN` : 'LƯU CA DẠY'} busy={save.busy} onPress={submit} />
      </FormFooter>
    </>
  );
}

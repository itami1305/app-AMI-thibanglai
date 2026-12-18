import { useState } from 'react';

import { teacherApi, type TeacherBooking } from '@/api/teacher';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { Choice } from '@/components/ui/choice';
import { ConfirmSheet } from '@/components/ui/confirm-sheet';
import { FieldError } from '@/components/ui/field-error';
import { FormFooter } from '@/components/ui/form-footer';
import { FormCell, FormPair, FormStack } from '@/components/ui/form-stack';
import { TextField } from '@/components/ui/text-field';
import { useAction } from '@/hooks/use-action';
import { colors } from '@/theme';
import { number, parseNumber } from '@/utils/format';

const attendance = [
  { value: 'present', label: 'Có mặt' },
  { value: 'absent', label: 'Vắng' },
] as const;

const toText = (value: number | null | undefined) => (value === null || value === undefined ? '' : number(value).replace(/\./g, ''));

export function ResultForm({ booking, onSaved }: { booking: TeacherBooking; onSaved: () => Promise<void> }) {
  const { result, session } = booking;
  const [status, setStatus] = useState<'present' | 'absent' | null>(result ? (result.present ? 'present' : 'absent') : null);
  const [hours, setHours] = useState(toText(result ? result.hours : session.hours));
  const [km, setKm] = useState(toText(result?.km));
  const [comment, setComment] = useState(result?.comment ?? '');
  const [reason, setReason] = useState('');
  const save = useAction('lưu kết quả buổi dạy', teacherApi.record, 'abnormal_result');
  const present = status === 'present';
  const abnormal = save.errors.confirm_abnormal !== undefined;

  const submit = async (confirmed = false) => {
    const errors: Record<string, string> = {};
    if (!status) errors.present = 'Cần chọn có mặt hoặc vắng.';
    if (present && parseNumber(hours) === null) errors.hours = 'Cần nhập số giờ, ví dụ 1,5.';
    if (present && session.has_distance && parseNumber(km) === null) errors.km = 'Cần nhập số km, ví dụ 20.';
    if (result && !reason.trim()) errors.edit_reason = 'Cần nhập lý do sửa.';
    if (Object.keys(errors).length > 0) return save.setErrors(errors);
    const saved = await save.run(booking.id, { present, hours: present ? parseNumber(hours) : null, km: present && session.has_distance ? parseNumber(km) : null, comment: comment.trim() || null, edit_reason: result ? reason.trim() : null, confirm_abnormal: confirmed });
    if (saved) await onSaved();
  };

  return (
    <>
      <Section title="Điểm danh">
        <Choice options={attendance} selected={status ? [status] : []} onToggle={(value) => {
            setStatus(value);
            save.setErrors({});
          }} colorOf={(value) => (value === 'present' ? colors.green : '#c72628')} />
        <FieldError message={save.errors.present} />
      </Section>
      <Section title="Kết quả">
        <FormStack>
          {present ? (
            <FormPair>
              <FormCell>
                <TextField label="Giờ học" keyboardType="decimal-pad" value={hours} onChangeText={setHours} error={save.errors.hours} />
              </FormCell>
              {session.has_distance ? (
                <FormCell>
                  <TextField label="Km đã chạy" keyboardType="decimal-pad" value={km} onChangeText={setKm} error={save.errors.km} />
                </FormCell>
              ) : null}
            </FormPair>
          ) : null}
          <TextField label="Nhận xét cho học viên" value={comment} onChangeText={setComment} multiline maxLength={1000} error={save.errors.comment} />
          {result ? <TextField label="Lý do sửa" value={reason} onChangeText={setReason} maxLength={300} error={save.errors.edit_reason} /> : null}
        </FormStack>
      </Section>
      <FormFooter errors={abnormal ? undefined : save.errors}>
        <Button title="LƯU KẾT QUẢ" busy={save.busy} onPress={() => submit()} />
      </FormFooter>
      <ConfirmSheet
        visible={abnormal}
        title="Số liệu bất thường"
        message={`${save.errors.confirm_abnormal ?? ''} Kiểm tra lại giờ và km. Nếu đúng thực tế thì vẫn lưu được.`}
        confirmLabel="VẪN LƯU"
        busy={save.busy}
        onConfirm={() => submit(true)}
        onClose={() => save.setErrors({})}
      />
    </>
  );
}

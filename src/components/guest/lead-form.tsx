import { useState } from 'react';

import { guestApi, type Lead } from '@/api/guest';
import { useAppConfig } from '@/components/layout/app-gate';
import { FormFooter } from '@/components/ui/form-footer';
import { LinkButton } from '@/components/ui/link-button';
import { SelectField } from '@/components/ui/select-field';
import { TextField } from '@/components/ui/text-field';
import { useAction } from '@/hooks/use-action';
import { openPrivacyPolicy } from '@/utils/links';
import { GuestButton } from './guest-button';

interface Props {
  submitLabel: string;
  /** Khóa học, gói hoặc trường mà khách đang xem. */
  extra?: Pick<Lead, 'course' | 'package' | 'exam_school_id'>;
  onSent?: () => void;
}

/** Form xin tư vấn, gửi vào danh sách Yêu cầu tư vấn của admin. */
export function LeadForm({ submitLabel, extra, onSent }: Props) {
  const interests = useAppConfig()?.site.lead_interests ?? [];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const action = useAction('gửi đăng ký tư vấn', guestApi.sendLead);

  const submit = async () => {
    const errors: Record<string, string> = {};
    if (!name.trim()) errors.name = 'Cần nhập họ tên.';
    if (!phone.trim()) errors.phone = 'Cần nhập số điện thoại.';
    if (Object.keys(errors).length > 0) return action.setErrors(errors);
    const sent = await action.run({ ...extra, name: name.trim(), phone: phone.trim(), interest, note: note.trim() || null });
    if (!sent) return;
    setName('');
    setPhone('');
    setNote('');
    onSent?.();
  };

  return (
    <>
      <TextField label="Họ và tên *" placeholder="Nguyễn Văn A" maxLength={100} autoComplete="name" value={name} onChangeText={setName} error={action.errors.name} />
      <TextField label="Số điện thoại / Zalo *" placeholder="09xx xxx xxx" maxLength={18} keyboardType="phone-pad" autoComplete="tel" value={phone} onChangeText={setPhone} error={action.errors.phone} />
      {interests.length > 0 ? <SelectField label="Hạng bằng quan tâm" value={interest} onChange={setInterest} options={interests.map((item) => ({ value: item, label: item }))} error={action.errors.interest} /> : null}
      <TextField label="Ghi chú" placeholder="Khu vực muốn học, thời gian rảnh..." maxLength={1000} multiline value={note} onChangeText={setNote} error={action.errors.note} />
      <FormFooter>
        <GuestButton title={submitLabel} icon="paper-plane" busy={action.busy} onPress={() => void submit()} />
      </FormFooter>
      <LinkButton title="AMI xử lý thông tin theo Chính sách bảo mật" onPress={() => void openPrivacyPolicy()} />
    </>
  );
}

import { router } from 'expo-router';
import { useState } from 'react';

import { teacherApi, type TeacherProfile } from '@/api/teacher';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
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
import { useApi } from '@/hooks/use-api';
import { isTime, parseDate, today } from '@/utils/format';

export default function NewExamScreen() {
  const state = useApi<TeacherProfile>('/teacher/profile', 'tải hạng được dạy');
  const [form, setForm] = useState({ name: '', date: '', time: '07:30', location: '' });
  const [license, setLicense] = useState<string | null>(null);
  const save = useAction('đề xuất kỳ sát hạch', teacherApi.createExam);
  const set = (key: keyof typeof form) => (text: string) => setForm((current) => ({ ...current, [key]: text }));

  const submit = async () => {
    const date = parseDate(form.date);
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Cần nhập tên kỳ thi.';
    if (!license) errors.license_class_code = 'Cần chọn hạng.';
    if (!date) errors.date = 'Ngày cần đúng dạng 17/12/2026.';
    if (!isTime(form.time)) errors.time = 'Giờ cần đúng dạng 07:30.';
    if (!form.location.trim()) errors.location = 'Cần nhập địa điểm.';
    if (!date || !license || Object.keys(errors).length > 0) return save.setErrors(errors);
    if (await save.run({ name: form.name.trim(), license_class_code: license, date, time: form.time, location: form.location.trim() })) router.dismissTo('/teacher/exams');
  };

  return (
    <AppScreen title="ĐỀ XUẤT KỲ SÁT HẠCH" back={{ label: 'Lịch sát hạch', href: '/teacher/exams' }}>
      <AsyncView state={state}>
        {({ teacher }) => (
          <Section title="Thông tin kỳ thi">
            <FormStack>
              <TextField label="Tên kỳ thi" value={form.name} onChangeText={set('name')} error={save.errors.name} />
              <AppText weight={600}>Hạng</AppText>
              <Choice columns={4} options={teacher.license_classes.map((code) => ({ value: code, label: code }))} selected={license ? [license] : []} onToggle={setLicense} />
              <FieldError message={save.errors.license_class_code} />
              <FormPair>
                <FormCell>
                  <DateField label="Ngày" min={today()} value={form.date} onChange={set('date')} error={save.errors.date} />
                </FormCell>
                <FormCell>
                  <TimeField label="Giờ" placeholder="07:30" value={form.time} onChange={set('time')} error={save.errors.time} />
                </FormCell>
              </FormPair>
              <TextField label="Địa điểm" value={form.location} onChangeText={set('location')} error={save.errors.location} />
            </FormStack>
          </Section>
        )}
      </AsyncView>
      <FormFooter errors={save.errors}>
        <Button title="GỬI AMI DUYỆT" busy={save.busy} onPress={submit} />
      </FormFooter>
    </AppScreen>
  );
}

import { useState } from 'react';

import { teacherApi, type Teacher } from '@/api/teacher';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { FormFooter } from '@/components/ui/form-footer';
import { FormStack } from '@/components/ui/form-stack';
import { TextField } from '@/components/ui/text-field';
import { useAction } from '@/hooks/use-action';

const fields = [
  { key: 'vehicle_plate', label: 'Biển số xe' },
  { key: 'vehicle_type', label: 'Loại xe' },
  { key: 'training_ground', label: 'Sân tập thường dạy' },
  { key: 'email', label: 'Email' },
] as const;
type Key = (typeof fields)[number]['key'];

export function ProfileForm({ teacher, onSaved }: { teacher: Teacher; onSaved: () => Promise<void> }) {
  const [form, setForm] = useState<Record<Key, string>>(() => ({ vehicle_plate: teacher.vehicle_plate ?? '', vehicle_type: teacher.vehicle_type ?? '', training_ground: teacher.training_ground ?? '', email: teacher.email ?? '' }));
  const save = useAction('lưu hồ sơ giáo viên', teacherApi.updateProfile);

  return (
    <Section title="Xe & liên hệ">
      <FormStack>
        {fields.map(({ key, label }) => (
          <TextField
            key={key}
            label={label}
            value={form[key]}
            onChangeText={(text) => setForm((current) => ({ ...current, [key]: text }))}
            keyboardType={key === 'email' ? 'email-address' : 'default'}
            autoCapitalize={key === 'email' ? 'none' : key === 'vehicle_plate' ? 'characters' : 'sentences'}
            error={save.errors[key]}
          />
        ))}
        <FormFooter errors={save.errors}>
          <Button
            title="LƯU XE & LIÊN HỆ"
            busy={save.busy}
            onPress={async () => {
              const body = Object.fromEntries(fields.map(({ key }) => [key, form[key].trim() || null]));
              if (await save.run(body)) await onSaved();
            }}
          />
        </FormFooter>
      </FormStack>
    </Section>
  );
}

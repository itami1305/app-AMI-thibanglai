import { useState } from 'react';

import { managerApi, type School, type SchoolInput } from '@/api/manager';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { Choice } from '@/components/ui/choice';
import { FormFooter } from '@/components/ui/form-footer';
import { FormStack } from '@/components/ui/form-stack';
import { TextField } from '@/components/ui/text-field';
import { useAction } from '@/hooks/use-action';
import { AddressPicker } from './address-picker';

const contacts = [
  { key: 'phone', label: 'Số điện thoại', keyboard: 'phone-pad' },
  { key: 'email', label: 'Email', keyboard: 'email-address' },
  { key: 'website', label: 'Website', keyboard: 'url' },
  { key: 'representative', label: 'Người đại diện', keyboard: 'default' },
] as const;
const counts = [
  { key: 'yard_area', label: 'Diện tích sân tập (m²)' },
  { key: 'practice_vehicle_count', label: 'Số xe tập lái' },
  { key: 'simulator_count', label: 'Số cabin học lái' },
  { key: 'theory_teacher_count', label: 'Số giáo viên lý thuyết' },
  { key: 'practice_teacher_count', label: 'Số giáo viên thực hành' },
] as const;

export function SchoolForm({ school, onSaved }: { school: School; onSaved: () => void }) {
  const [form, setForm] = useState<SchoolInput>(() => {
    const { phone, email, website, representative, province_code, ward_id, address_detail, yard_area, practice_vehicle_count, simulator_count, theory_teacher_count, practice_teacher_count, has_dat } = school;
    return { phone, email, website, representative, province_code, ward_id, address_detail, yard_area, practice_vehicle_count, simulator_count, theory_teacher_count, practice_teacher_count, has_dat };
  });
  const save = useAction('lưu thông tin trường', managerApi.updateSchool);
  const patch = (next: Partial<SchoolInput>) => setForm((current) => ({ ...current, ...next }));

  const submit = async () => {
    const errors: Record<string, string> = {};
    if (!form.province_code) errors.province_code = 'Cần chọn tỉnh/thành.';
    if (!form.address_detail?.trim()) errors.address_detail = 'Cần nhập địa chỉ chi tiết.';
    if (Object.keys(errors).length > 0) return save.setErrors(errors);
    if (await save.run(form)) onSaved();
  };

  return (
    <>
      <Section title="Liên hệ & địa chỉ">
        <FormStack>
          {contacts.map(({ key, label, keyboard }) => (
            <TextField key={key} label={label} value={form[key] ?? ''} keyboardType={keyboard} autoCapitalize={key === 'representative' ? 'words' : 'none'} onChangeText={(text) => patch({ [key]: text || null })} error={save.errors[key]} />
          ))}
          <AddressPicker province={form.province_code} ward={form.ward_id} onChange={patch} errors={save.errors} />
          <TextField label="Địa chỉ chi tiết" value={form.address_detail ?? ''} onChangeText={(address_detail) => patch({ address_detail })} error={save.errors.address_detail} />
        </FormStack>
      </Section>
      <Section title="Cơ sở vật chất">
        <FormStack>
          {counts.map(({ key, label }) => (
            <TextField key={key} label={label} keyboardType="number-pad" value={form[key] === null ? '' : String(form[key])} onChangeText={(text) => patch({ [key]: text.replace(/\D/g, '') ? Number(text.replace(/\D/g, '')) : null })} error={save.errors[key]} />
          ))}
          <AppText weight={600}>Thiết bị DAT</AppText>
          <Choice
            options={[
              { value: 'yes', label: 'Có' },
              { value: 'no', label: 'Không' },
            ]}
            selected={[form.has_dat ? 'yes' : 'no']}
            onToggle={(value) => patch({ has_dat: value === 'yes' })}
          />
        </FormStack>
      </Section>
      <FormFooter errors={save.errors}>
        <Button title="LƯU THÔNG TIN TRƯỜNG" busy={save.busy} onPress={submit} />
      </FormFooter>
    </>
  );
}

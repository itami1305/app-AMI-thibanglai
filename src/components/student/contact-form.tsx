import { useState } from 'react';

import { studentApi, type StudentProfile } from '@/api/student';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { FormFooter } from '@/components/ui/form-footer';
import { FormStack } from '@/components/ui/form-stack';
import { TextField } from '@/components/ui/text-field';
import { useAction } from '@/hooks/use-action';

export function ContactForm({ profile, onSaved }: { profile: StudentProfile; onSaved: () => Promise<void> }) {
  const [email, setEmail] = useState(profile.email ?? '');
  const [address, setAddress] = useState(profile.address_detail ?? '');
  const save = useAction('lưu thông tin liên hệ', studentApi.updateProfile);

  return (
    <Section title="Thông tin liên hệ">
      <FormStack>
        <TextField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" error={save.errors.email} />
        <TextField label="Số nhà, đường, thôn" value={address} onChangeText={setAddress} error={save.errors.address_detail} />
        <FormFooter errors={save.errors}>
          <Button
            title="LƯU THÔNG TIN LIÊN HỆ"
            busy={save.busy}
            onPress={async () => {
              if (await save.run({ email: email.trim() || null, address_detail: address.trim() || null })) await onSaved();
            }}
          />
        </FormFooter>
      </FormStack>
    </Section>
  );
}

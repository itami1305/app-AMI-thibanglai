import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { FormFooter } from '@/components/ui/form-footer';
import { FormStack } from '@/components/ui/form-stack';
import { TextField } from '@/components/ui/text-field';
import { useAction } from '@/hooks/use-action';
import { api } from '@/services/api';
import { useRoleTheme } from '@/theme';
import { AppScreen } from './app-screen';

/** Đổi mật khẩu, dùng chung cho hai vai trò. */
export function PasswordScreen() {
  const { role } = useRoleTheme();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [again, setAgain] = useState('');
  const save = useAction('đổi mật khẩu', () => api.put('/auth/password', { current_password: current, password: next }));

  const submit = async () => {
    const errors: Record<string, string> = {};
    if (!current) errors.current_password = 'Cần nhập mật khẩu hiện tại.';
    if (next.length < 8) errors.password = 'Mật khẩu mới cần ít nhất 8 ký tự.';
    if (next !== again) errors.again = 'Mật khẩu nhập lại không khớp.';
    if (Object.keys(errors).length > 0) return save.setErrors(errors);
    if (await save.run()) router.back();
  };

  return (
    <AppScreen title="ĐỔI MẬT KHẨU" back={{ label: 'Hồ sơ', href: `/${role}/profile` }}>
      <Section title="Mật khẩu">
        <FormStack>
          <TextField label="Mật khẩu hiện tại" value={current} onChangeText={setCurrent} secureTextEntry autoComplete="current-password" error={save.errors.current_password} />
          <TextField label="Mật khẩu mới" value={next} onChangeText={setNext} secureTextEntry autoComplete="new-password" error={save.errors.password} />
          <TextField label="Nhập lại mật khẩu mới" value={again} onChangeText={setAgain} secureTextEntry autoComplete="new-password" error={save.errors.again} />
        </FormStack>
      </Section>
      <FormFooter errors={save.errors}>
        <Button title="LƯU MẬT KHẨU" busy={save.busy} onPress={submit} />
      </FormFooter>
    </AppScreen>
  );
}

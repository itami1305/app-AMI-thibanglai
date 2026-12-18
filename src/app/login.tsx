import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { Role } from '@/api/types';
import { AuthScreen } from '@/components/auth/auth-screen';
import { PasswordField, PhoneField } from '@/components/auth/fields';
import { LoginButton } from '@/components/auth/login-button';
import { LoginHelpSheet, type LoginHelp } from '@/components/auth/login-help-sheet';
import { RoleCards } from '@/components/auth/role-cards';
import { AppText } from '@/components/ui/app-text';
import { LinkButton } from '@/components/ui/link-button';
import { useAction } from '@/hooks/use-action';
import { login } from '@/services/auth';
import { colors, rs } from '@/theme';

export default function LoginScreen() {
  const [role, setRole] = useState<Role>('student');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [help, setHelp] = useState<LoginHelp | null>(null);
  const action = useAction('đăng nhập', login);

  const submit = () => {
    const errors: Record<string, string> = {};
    if (!phone.trim()) errors.phone = 'Cần nhập số điện thoại.';
    if (!password) errors.password = 'Cần nhập mật khẩu.';
    if (Object.keys(errors).length > 0) return action.setErrors(errors);
    void action.run(role, phone.trim(), password);
  };

  return (
    <AuthScreen>
      <StatusBar style="dark" />
      <AppText align="center" color={colors.strong}>
        Chọn vai trò của bạn để đăng nhập
      </AppText>
      <RoleCards role={role} onChange={setRole} />
      <PhoneField value={phone} onChangeText={setPhone} error={action.errors.phone} />
      <PasswordField value={password} onChangeText={setPassword} error={action.errors.password} onSubmitEditing={submit} />
      <Pressable accessibilityRole="button" hitSlop={rs(12)} onPress={() => setHelp('password')} style={styles.forgot}>
        <AppText size={14.4} weight={600} color={colors.link}>
          Quên mật khẩu?
        </AppText>
      </Pressable>
      <LoginButton title="ĐĂNG NHẬP" busy={action.busy} onPress={submit} />
      <View style={styles.register}>
        <AppText size={14.5}>Chưa có tài khoản? </AppText>
        <Pressable accessibilityRole="button" hitSlop={rs(12)} onPress={() => (role === 'teacher' ? router.push('/register') : setHelp('register'))}>
          <AppText size={14.8} weight={700} color="#ae3232">
            Đăng ký ngay
          </AppText>
        </Pressable>
      </View>
      <LinkButton title="Về trang chủ" onPress={() => router.dismissTo('/guest')} />

      <LoginHelpSheet help={help} onClose={() => setHelp(null)} />
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  forgot: { alignSelf: 'flex-end', marginTop: rs(-2) },
  register: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
});

import { router, type Href } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';
import { useAction } from '@/hooks/use-action';
import { isBiometricEnabled, logout, setBiometric, useAuth } from '@/services/auth';
import { showToast } from '@/services/toast';
import { useRoleTheme } from '@/theme';

/** Bảng menu mở từ nút ba gạch. */
export function MenuSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { session } = useAuth();
  const { role } = useRoleTheme();
  const [biometric, setEnabled] = useState(false);
  const leave = useAction('đăng xuất', logout);
  const toggle = useAction('đổi đăng nhập nhanh', async () => {
    await setBiometric(!biometric);
    setEnabled(!biometric);
    showToast(biometric ? 'Đã tắt đăng nhập bằng vân tay / Face ID.' : 'Đã bật. Lần sau đăng nhập bằng vân tay / Face ID.');
  });

  useEffect(() => {
    if (visible) void isBiometricEnabled().then(setEnabled);
  }, [visible]);

  const open = (path: string) => {
    onClose();
    router.navigate(`/${role}/${path}` as Href);
  };

  return (
    <Sheet visible={visible} title={session?.account.name ?? ''} subtitle={session?.account.subtitle} onClose={onClose}>
      <Button title="Hồ sơ cá nhân" onPress={() => open('profile')} />
      {role === 'teacher' ? <Button title="Trường" variant="outline" onPress={() => open('school')} /> : null}
      <Button title={role === 'student' ? 'Lịch thi' : 'Lịch sát hạch'} variant="outline" onPress={() => open('exams')} />
      {role === 'student' ? <Button title="Học phí" variant="outline" onPress={() => open('tuition')} /> : null}
      <Button title="Đổi mật khẩu" variant="outline" onPress={() => open('password')} />
      {Platform.OS === 'web' ? null : <Button title={biometric ? 'Tắt vân tay / Face ID' : 'Bật vân tay / Face ID'} variant="outline" busy={toggle.busy} onPress={toggle.run} />}
      <Button title="ĐĂNG XUẤT" variant="outline" busy={leave.busy} onPress={leave.run} />
    </Sheet>
  );
}

import { useState } from 'react';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { LinkButton } from '@/components/ui/link-button';
import { Sheet } from '@/components/ui/sheet';
import { TextField } from '@/components/ui/text-field';
import { useAction } from '@/hooks/use-action';
import { deleteAccount } from '@/services/auth';
import { openAccountDeletion } from '@/utils/links';

/** Xóa tài khoản: nói rõ phần bị xóa, phần giữ lại và hỏi lại mật khẩu. Xóa xong thì về trang khách. */
export function DeleteAccountSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const [password, setPassword] = useState('');
  const action = useAction('xóa tài khoản', deleteAccount);

  const close = () => {
    setPassword('');
    action.setErrors({});
    onClose();
  };
  const submit = () => {
    if (!password) return action.setErrors({ password: 'Cần nhập mật khẩu.' });
    void action.run(password);
  };

  return (
    <Sheet visible={visible} title="Xóa tài khoản" subtitle="Không khôi phục được sau khi xóa." onClose={close} closeLabel="QUAY LẠI">
      <AppText>Tài khoản đăng nhập, thông báo và dữ liệu ôn tập bị xóa. Buổi học chưa diễn ra được hủy. Hồ sơ đào tạo và học phí được giữ theo quy định pháp luật.</AppText>
      <LinkButton title="Xem dữ liệu nào bị xóa, dữ liệu nào giữ lại" onPress={() => void openAccountDeletion()} />
      <TextField label="Nhập mật khẩu để xác nhận" value={password} onChangeText={setPassword} secureTextEntry autoComplete="current-password" error={action.errors.password} />
      <Button title="XÓA TÀI KHOẢN" busy={action.busy} onPress={submit} />
    </Sheet>
  );
}

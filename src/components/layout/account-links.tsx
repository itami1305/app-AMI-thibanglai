import { useState } from 'react';
import { View } from 'react-native';

import { LinkButton } from '@/components/ui/link-button';
import { openPrivacyPolicy } from '@/utils/links';
import { DeleteAccountSheet } from './delete-account-sheet';

/** Cuối màn hồ sơ của hai vai trò: chính sách bảo mật và xóa tài khoản. */
export function AccountLinks() {
  const [deleting, setDeleting] = useState(false);
  return (
    <View>
      <LinkButton title="Chính sách bảo mật" onPress={() => void openPrivacyPolicy()} />
      <LinkButton title="Xóa tài khoản" onPress={() => setDeleting(true)} />
      <DeleteAccountSheet visible={deleting} onClose={() => setDeleting(false)} />
    </View>
  );
}

import { router, usePathname } from 'expo-router';

import { useAppConfig } from '@/components/layout/app-gate';
import { MenuDrawer } from '@/components/layout/menu-drawer';
import { LinkButton } from '@/components/ui/link-button';
import { callPhone, openPrivacyPolicy } from '@/utils/links';
import { GuestButton } from './guest-button';
import { isActive, menuItems, openGuest } from './guest-nav';

/** Menu trượt của khách: các trang như website, thêm nút Đăng nhập. */
export function GuestMenu({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const config = useAppConfig();
  const go = (action: () => void) => {
    onClose();
    action();
  };
  return (
    <MenuDrawer
      visible={visible}
      onClose={onClose}
      items={menuItems.map((item) => ({ ...item, active: isActive(pathname, item.href) }))}
      onSelect={(href) => go(() => openGuest(href))}
      actions={
        <>
          <GuestButton title="Đăng nhập" onPress={() => go(() => router.navigate('/login'))} />
          {config?.hotline ? <GuestButton title={`Hotline: ${config.hotline}`} icon="phone" variant="outline" onPress={() => callPhone(config.hotline ?? '')} /> : null}
          <LinkButton title="Chính sách bảo mật" onPress={() => go(() => void openPrivacyPolicy())} />
        </>
      }
    />
  );
}

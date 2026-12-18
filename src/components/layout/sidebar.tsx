import { router, usePathname, type Href } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { useAction } from '@/hooks/use-action';
import { logout, useAuth } from '@/services/auth';
import { colors, rs, useRoleTheme } from '@/theme';
import { initial } from '@/utils/format';
import { MenuDrawer } from './menu-drawer';
import { isSidebarActive, sidebarLinks } from './sidebar-nav';

/** Sidebar của học viên và giáo viên, cùng kiểu với menu của khách. */
export function Sidebar({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { role, light, deep } = useRoleTheme();
  const { session } = useAuth();
  const pathname = usePathname().replace(/\/$/, '');
  const leave = useAction('đăng xuất', logout);
  const account = session?.account;
  const links = sidebarLinks[role];

  return (
    <MenuDrawer
      visible={visible}
      onClose={onClose}
      items={links.map(({ href, label }) => ({ href, label, active: isSidebarActive(pathname, href, role) }))}
      onSelect={(href) => {
        onClose();
        router.dismissTo(href as Href);
      }}
      intro={
        <View style={styles.user}>
          <View style={[styles.avatar, { backgroundColor: light }]}>
            <AppText size={17} weight={700} color={deep}>
              {initial(account?.name ?? '')}
            </AppText>
          </View>
          <View style={styles.info}>
            <AppText size={15} weight={700} numberOfLines={1}>
              {account?.name ?? ''}
            </AppText>
            {account?.subtitle ? (
              <AppText size={12.5} color={colors.muted} numberOfLines={1}>
                {account.subtitle}
              </AppText>
            ) : null}
          </View>
        </View>
      }
      actions={<Button title="Đăng xuất" busy={leave.busy} onPress={leave.run} />}
    />
  );
}

const styles = StyleSheet.create({
  user: { flexDirection: 'row', alignItems: 'center', gap: rs(10), paddingHorizontal: rs(18), paddingVertical: rs(12), borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  avatar: { width: rs(42), height: rs(42), borderRadius: rs(21), alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, minWidth: 0 },
});

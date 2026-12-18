import { router, type Href } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { useAuth } from '@/services/auth';
import { colors, CONTENT_WIDTH, rs, useRoleTheme } from '@/theme';
import { initial } from '@/utils/format';

/** Thanh trên: menu mở sidebar, tiêu đề giữa, ảnh đại diện và chuông thông báo. */
export function Header({ title, actions, onOpenSidebar }: { title: string; actions: boolean; onOpenSidebar?: () => void }) {
  const theme = useRoleTheme();
  const insets = useSafeAreaInsets();
  const { session, unread } = useAuth();
  const base = `/${theme.role}`;

  return (
    <View style={{ backgroundColor: theme.accent, paddingTop: insets.top }}>
      <StatusBar style={theme.role === 'teacher' ? 'light' : 'dark'} />
      <View style={[styles.bar, { height: rs(theme.headerHeight) }]}>
        <AppText accessibilityRole="header" numberOfLines={1} size={16.4} weight={700} color={theme.onAccent} align="center" style={styles.title}>
          {title}
        </AppText>
        {actions ? (
          <>
            <Pressable accessibilityRole="button" accessibilityLabel="Menu" onPress={onOpenSidebar} style={styles.button}>
              <Icon name="menu" size={26} color={theme.onAccent} />
            </Pressable>
            <View style={styles.right}>
              <Pressable accessibilityRole="button" accessibilityLabel="Hồ sơ cá nhân" onPress={() => router.navigate(`${base}/profile` as Href)} style={styles.button}>
                <View style={styles.avatar}>
                  <AppText size={15} weight={700} color={theme.deep}>
                    {initial(session?.account.name ?? '')}
                  </AppText>
                </View>
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel={`Thông báo, ${unread} chưa đọc`} onPress={() => router.navigate(`${base}/notifications` as Href)} style={styles.button}>
                <Icon name="chuong" size={25} color={theme.onAccent} />
                {unread > 0 ? (
                  <View style={[styles.badge, { backgroundColor: theme.role === 'student' ? '#ffe9b0' : theme.accent, borderColor: theme.role === 'student' ? '#ffe9b0' : colors.white }]}>
                    <AppText size={10.5} weight={700} color={theme.onAccent} style={styles.badgeText}>
                      {unread > 9 ? '9+' : unread}
                    </AppText>
                  </View>
                ) : null}
              </Pressable>
            </View>
          </>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { width: CONTENT_WIDTH, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: rs(8) },
  title: { position: 'absolute', left: rs(54), right: rs(92) },
  button: { width: rs(44), height: rs(44), alignItems: 'center', justifyContent: 'center' },
  right: { flexDirection: 'row' },
  avatar: { width: rs(32), height: rs(32), borderRadius: rs(16), backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: rs(4), right: rs(3), minWidth: rs(17), height: rs(17), borderRadius: rs(9), borderWidth: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: rs(3) },
  badgeText: { lineHeight: rs(14) },
});

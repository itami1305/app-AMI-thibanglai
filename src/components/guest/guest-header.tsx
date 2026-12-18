import { Image } from 'expo-image';
import { usePathname } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { FaIcon } from '@/components/ui/fa-icon';
import { colors, CONTENT_WIDTH, rs, useRoleTheme } from '@/theme';
import { headerItems, isActive, openGuest } from './guest-nav';

/** Thanh đầu giống header mobile của website: logo và bốn mục chính. */
export function GuestHeader() {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const { accent } = useRoleTheme();
  return (
    <View style={[styles.bar, { paddingTop: insets.top }]}>
      <View style={styles.row}>
        {headerItems.map(({ href, label, icon }) => {
          const active = isActive(pathname, href);
          const color = active ? accent : '#e0a3a3';
          return (
            <Pressable key={href} accessibilityRole="link" accessibilityState={{ selected: active }} accessibilityLabel={label} onPress={() => openGuest(href)} style={styles.item}>
              {icon ? (
                <View style={[styles.icon, { borderColor: color }]}>
                  <FaIcon name={icon} size={22} color={color} />
                </View>
              ) : (
                <Image source={require('@assets/images/logo-ami.webp')} style={styles.logo} contentFit="contain" />
              )}
              <AppText size={10.5} weight={700} align="center" color={active ? '#9c0000' : '#000000'} style={styles.label}>
                {label.toLocaleUpperCase('vi')}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: colors.white, boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.12)', zIndex: 10 },
  row: { width: CONTENT_WIDTH, alignSelf: 'center', flexDirection: 'row', alignItems: 'flex-start', paddingVertical: rs(6), paddingHorizontal: rs(6) },
  item: { flex: 1, alignItems: 'center', minHeight: rs(72) },
  icon: { width: rs(44), height: rs(44), borderWidth: 2, borderRadius: rs(10), alignItems: 'center', justifyContent: 'center', marginBottom: rs(4) },
  logo: { width: '92%', height: rs(47), marginBottom: rs(1) },
  label: { lineHeight: rs(13) },
});

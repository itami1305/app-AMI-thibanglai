import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppConfig } from '@/components/layout/app-gate';
import { AppText } from '@/components/ui/app-text';
import { FaIcon, type FaIconName } from '@/components/ui/fa-icon';
import { colors, CONTENT_WIDTH, rs } from '@/theme';
import { callPhone, openLink } from '@/utils/links';
import { openGuest } from './guest-nav';

/** Thanh đỏ dưới cùng giống website: Menu, Hotline, Zalo, Video. */
export function GuestBottomNav({ onMenu }: { onMenu: () => void }) {
  const insets = useSafeAreaInsets();
  const config = useAppConfig();
  // Chưa tải được cấu hình thì mở trang Liên hệ thay vì để nút không phản hồi.
  const contact = () => openGuest('/guest/contact');
  const items: { label: string; icon: FaIconName | null; onPress: () => void }[] = [
    { label: 'Menu', icon: 'bars', onPress: onMenu },
    { label: 'Hotline', icon: 'phone', onPress: () => (config?.hotline ? callPhone(config.hotline) : contact()) },
    { label: 'Zalo', icon: null, onPress: () => (config?.zalo ? openLink(config.zalo) : contact()) },
    { label: 'Video', icon: 'video', onPress: () => openGuest('/guest?section=video') },
  ];
  return (
    <LinearGradient colors={['#c4100c', '#990000']} style={{ paddingBottom: insets.bottom }}>
      <View style={styles.row}>
        {items.map(({ label, icon, onPress }) => (
          <Pressable key={label} accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.item}>
            {icon ? (
              <FaIcon name={icon} size={20} color={colors.white} />
            ) : (
              <View style={styles.zalo}>
                <AppText size={9} weight={700} color={colors.white} style={styles.zaloText}>
                  Zalo
                </AppText>
              </View>
            )}
            <AppText size={12} weight={600} color={colors.white}>
              {label}
            </AppText>
          </Pressable>
        ))}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  row: { width: CONTENT_WIDTH, alignSelf: 'center', flexDirection: 'row', minHeight: rs(60) },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: rs(3) },
  zalo: { height: rs(20), justifyContent: 'center', borderWidth: 2, borderColor: colors.white, borderRadius: rs(6), paddingHorizontal: rs(3) },
  zaloText: { lineHeight: rs(12) },
});

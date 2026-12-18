import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, View } from 'react-native';

import { FaIcon } from '@/components/ui/fa-icon';
import { colors, redGradient, rs, useRoleTheme } from '@/theme';
import { openGuest } from './guest-nav';

/** Hai nút tròn nổi ở trang chủ: gọi tư vấn và đăng ký khóa học. */
export function HomeFloating({ onContact }: { onContact: () => void }) {
  const { accent } = useRoleTheme();
  return (
    <View style={styles.box}>
      <Pressable accessibilityRole="button" accessibilityLabel="Liên hệ tư vấn" onPress={onContact} style={[styles.button, styles.white]}>
        <FaIcon name="phone" size={20} color={accent} />
      </Pressable>
      <Pressable accessibilityRole="link" accessibilityLabel="Đăng ký ngay" onPress={() => openGuest('/guest/courses')} style={styles.button}>
        <LinearGradient colors={redGradient} style={styles.fill}>
          <FaIcon name="file-signature" size={20} color={colors.white} />
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { position: 'absolute', right: rs(14), bottom: rs(16), gap: rs(12) },
  button: { width: rs(54), height: rs(54), borderRadius: rs(27), overflow: 'hidden', alignItems: 'center', justifyContent: 'center', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.22)' },
  fill: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  white: { backgroundColor: colors.white, borderWidth: 1, borderColor: '#f3c6c6' },
});

import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { useAction } from '@/hooks/use-action';
import { loginWithBiometric } from '@/services/auth';
import { showToast } from '@/services/toast';
import { rs } from '@/theme';

const providers = [
  { name: 'Apple', image: require('@assets/images/apple.webp') },
  { name: 'Google', image: require('@assets/images/google.webp') },
] as const;

/** Vân tay / Face ID và hai nút Apple, Google. */
export function QuickLogin() {
  const biometric = useAction('đăng nhập bằng vân tay / Face ID', loginWithBiometric);
  return (
    <>
      <Pressable accessibilityRole="button" disabled={biometric.busy} onPress={biometric.run} style={styles.biometric}>
        <Image source={require('@assets/images/van-tay.webp')} style={styles.finger} contentFit="contain" />
        <AppText size={14.3}>Đăng nhập bằng vân tay / Face ID</AppText>
      </Pressable>
      <View style={styles.row}>
        <View style={styles.line} />
        {providers.map(({ name, image }) => (
          <Pressable key={name} accessibilityRole="button" accessibilityLabel={`Đăng nhập bằng ${name}`} onPress={() => showToast(`Đăng nhập bằng ${name} chưa được hỗ trợ. Vui lòng dùng số điện thoại.`)} style={styles.circle}>
            <Image source={image} style={styles.logo} contentFit="contain" />
          </Pressable>
        ))}
        <View style={styles.line} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  biometric: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: rs(8), minHeight: rs(36) },
  finger: { width: rs(22), height: rs(23) },
  row: { flexDirection: 'row', alignItems: 'center', gap: rs(12) },
  line: { flex: 1, height: 1, backgroundColor: '#d5d8df' },
  circle: { width: rs(44), height: rs(44), borderRadius: rs(22), borderWidth: 1, borderColor: '#d0d3da', alignItems: 'center', justifyContent: 'center' },
  logo: { width: rs(22), height: rs(22) },
});

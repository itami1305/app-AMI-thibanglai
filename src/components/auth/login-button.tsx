import { LinearGradient } from 'expo-linear-gradient';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { colors, rs } from '@/theme';

/** Nút đỏ cam hai lớp của màn đăng nhập. */
export function LoginButton({ title, busy, onPress }: { title: string; busy: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ busy, disabled: busy }} disabled={busy} onPress={onPress} style={({ pressed }) => ({ opacity: pressed || busy ? 0.85 : 1 })}>
      <LinearGradient colors={['#dd4046', '#ea6738', '#f08a3c']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.outer}>
        <LinearGradient colors={['#d0282e', '#d32e2e', '#e04f31', '#e65a33']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.inner}>
          {busy ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <AppText size={18} weight={700} color={colors.white}>
              {title}
            </AppText>
          )}
        </LinearGradient>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  outer: { height: rs(49.5), borderRadius: rs(24), padding: rs(2) },
  inner: { flex: 1, borderRadius: rs(22), alignItems: 'center', justifyContent: 'center' },
});

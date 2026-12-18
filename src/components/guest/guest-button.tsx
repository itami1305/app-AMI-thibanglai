import { LinearGradient } from 'expo-linear-gradient';
import { ActivityIndicator, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { FaIcon, type FaIconName } from '@/components/ui/fa-icon';
import { colors, redGradient, rs, useRoleTheme } from '@/theme';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'red' | 'dark' | 'outline' | 'white';
  icon?: FaIconName;
  busy?: boolean;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/** Nút theo kiểu website: đỏ chuyển sắc, tối, viền đỏ. */
export function GuestButton({ title, onPress, variant = 'red', icon, busy, size = 15, style }: Props) {
  const { accent } = useRoleTheme();
  const look = {
    red: { background: accent, text: colors.white, border: 'transparent' },
    dark: { background: '#2f2f2f', text: colors.white, border: 'transparent' },
    outline: { background: colors.white, text: accent, border: accent },
    white: { background: colors.white, text: '#111111', border: colors.white },
  }[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!busy, busy: !!busy }}
      disabled={busy}
      onPress={onPress}
      style={({ pressed }) => [styles.button, { backgroundColor: look.background, borderColor: look.border, opacity: pressed ? 0.85 : 1 }, style]}>
      {variant === 'red' ? <LinearGradient colors={redGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} /> : null}
      {busy ? (
        <ActivityIndicator color={look.text} />
      ) : (
        <View style={styles.content}>
          {icon ? <FaIcon name={icon} size={size} color={look.text} /> : null}
          <AppText size={size} weight={700} color={look.text} align="center" style={styles.label}>
            {title}
          </AppText>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: rs(46), borderRadius: rs(10), borderWidth: 2, overflow: 'hidden', paddingHorizontal: rs(16), paddingVertical: rs(8), alignItems: 'center', justifyContent: 'center' },
  content: { flexDirection: 'row', alignItems: 'center', gap: rs(8) },
  label: { flexShrink: 1 },
});

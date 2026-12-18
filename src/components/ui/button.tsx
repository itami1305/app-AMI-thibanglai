import { ActivityIndicator, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, rs, useRoleTheme } from '@/theme';
import { AppText } from './app-text';
import { Icon, type IconName } from './icon';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'white' | 'ghost-white';
  icon?: IconName;
  disabled?: boolean;
  busy?: boolean;
  height?: number;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

export function Button({ title, onPress, variant = 'primary', icon, disabled, busy, height = 46, size = 15, style }: Props) {
  const theme = useRoleTheme();
  const off = disabled || busy;
  const look = {
    primary: { background: off ? colors.track : theme.accent, text: off ? colors.faint : theme.onAccent, border: 'transparent' },
    outline: { background: colors.white, text: '#3f4650', border: '#8f98a5' },
    white: { background: colors.white, text: theme.deep, border: colors.white },
    'ghost-white': { background: 'transparent', text: colors.white, border: colors.white },
  }[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!off, busy: !!busy }}
      disabled={off}
      onPress={onPress}
      style={({ pressed }) => [styles.button, { minHeight: rs(height), backgroundColor: look.background, borderColor: look.border, opacity: pressed ? 0.8 : 1 }, style]}>
      {busy ? (
        <ActivityIndicator color={look.text} />
      ) : (
        <View style={styles.content}>
          {icon ? <Icon name={icon} color={look.text} /> : null}
          <AppText size={size} weight={700} color={look.text} align="center" style={styles.label}>
            {title}
          </AppText>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { borderRadius: rs(8), borderWidth: 1.3, paddingHorizontal: rs(12), paddingVertical: rs(6), alignItems: 'center', justifyContent: 'center' },
  content: { flexDirection: 'row', alignItems: 'center', gap: rs(8) },
  label: { flexShrink: 1 },
});

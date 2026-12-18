import { Pressable, StyleSheet } from 'react-native';

import { rs, useRoleTheme } from '@/theme';
import { AppText } from './app-text';

/** Nút dạng chữ gạch chân. */
export function LinkButton({ title, onPress }: { title: string; onPress: () => void }) {
  const { deep } = useRoleTheme();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.link}>
      <AppText weight={600} color={deep} style={styles.text}>
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({ link: { minHeight: rs(44), justifyContent: 'center', alignSelf: 'center', paddingHorizontal: rs(10) }, text: { textDecorationLine: 'underline' } });

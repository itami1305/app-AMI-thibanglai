import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { rs, useRoleTheme } from '@/theme';

/** Nút quay lại, luôn về đúng màn ghi trên nhãn dù mở từ đâu. */
export function BackLink({ label, href }: { label: string; href: string }) {
  const { deep } = useRoleTheme();
  return (
    <Pressable accessibilityRole="link" onPress={() => router.dismissTo(href as Href)} style={styles.link}>
      <Icon name="phai" size={18} color={deep} flip />
      <AppText weight={600} color={deep}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({ link: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: rs(5), minHeight: rs(44), marginVertical: rs(-10), paddingRight: rs(10) } });

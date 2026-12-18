import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { FaIcon } from '@/components/ui/fa-icon';
import { rs, useRoleTheme } from '@/theme';

export function BackLink({ title, onPress }: { title: string; onPress: () => void }) {
  const { accent } = useRoleTheme();
  return (
    <Pressable accessibilityRole="link" onPress={onPress} style={styles.link}>
      <FaIcon name="arrow-left" size={14} color={accent} />
      <AppText size={14.5} weight={600} color={accent}>
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({ link: { flexDirection: 'row', alignItems: 'center', gap: rs(8), alignSelf: 'flex-start', minHeight: rs(40) } });

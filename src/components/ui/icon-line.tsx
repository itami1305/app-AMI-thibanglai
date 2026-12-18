import { StyleSheet, View } from 'react-native';

import { colors, rs } from '@/theme';
import { AppText } from './app-text';
import { Icon, type IconName } from './icon';

/** Một dòng có biểu tượng nét đứng trước. */
export function IconLine({ icon, text, color = colors.text }: { icon: IconName; text: string; color?: string }) {
  return (
    <View style={styles.row}>
      <Icon name={icon} size={17} color={color} />
      <AppText color={color} style={styles.text}>
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', gap: rs(8) }, text: { flex: 1 } });

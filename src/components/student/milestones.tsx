import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import type { StudentProgress } from '@/api/student';
import { AppText } from '@/components/ui/app-text';
import { colors, rs } from '@/theme';

const images = {
  done: { source: require('@assets/images/gv2-dat.webp'), label: 'Đã xong' },
  current: { source: require('@assets/images/gv2-dang.webp'), label: 'Đang học' },
  todo: { source: require('@assets/images/gv2-chua.webp'), label: 'Chưa đến' },
} as const;

export function Milestones({ items }: { items: StudentProgress['milestones'] }) {
  return (
    <View>
      {items.map((item, index) => (
        <View key={item.key} style={styles.row}>
          <View style={styles.side}>
            <Image source={images[item.state].source} accessibilityLabel={images[item.state].label} style={styles.icon} contentFit="contain" />
            {index < items.length - 1 ? <View style={styles.line} /> : null}
          </View>
          <View style={styles.main}>
            <AppText weight={600}>{item.label}</AppText>
            <AppText size={13.5} color={colors.muted}>
              {item.detail}
            </AppText>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: rs(12) },
  side: { alignItems: 'center', width: rs(20) },
  icon: { width: rs(20), height: rs(20) },
  line: { flex: 1, width: 2, marginVertical: rs(3), backgroundColor: colors.border },
  main: { flex: 1, paddingBottom: rs(14) },
});

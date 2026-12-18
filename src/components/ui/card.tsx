import type { PropsWithChildren, ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { cardShadow, colors, rs } from '@/theme';
import { AppText } from './app-text';

export function Card({ children, style }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  return <View style={[styles.card, style]}>{children}</View>;
}

/** Tiêu đề chữ in nằm ngoài thẻ, theo mẫu 1. */
export function Heading({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <View style={styles.heading}>
      <AppText accessibilityRole="header" size={15.5} weight={700} color={colors.strong} style={styles.title}>
        {title.toLocaleUpperCase('vi')}
      </AppText>
      {right}
    </View>
  );
}

export function Section({ title, right, children, style }: PropsWithChildren<{ title: string; right?: ReactNode; style?: StyleProp<ViewStyle> }>) {
  return (
    <View style={styles.section}>
      <Heading title={title} right={right} />
      <Card style={style}>{children}</Card>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.white, borderRadius: rs(11), paddingVertical: rs(15), paddingHorizontal: rs(16), ...cardShadow },
  section: { gap: rs(10) },
  heading: { flexDirection: 'row', alignItems: 'center', gap: rs(10), marginTop: rs(5) },
  title: { flexShrink: 1, letterSpacing: -0.3 },
});

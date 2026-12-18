import { Children, Fragment, type PropsWithChildren, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors, rs } from '@/theme';
import { AppText } from './app-text';

/** Danh sách dòng có đường kẻ giữa các dòng. */
export function Rows({ children }: PropsWithChildren) {
  const items = Children.toArray(children);
  return (
    <View>
      {items.map((item, index) => (
        <Fragment key={index}>
          <View style={[styles.item, index === 0 && styles.first, index === items.length - 1 && styles.last, index > 0 && styles.line]}>{item}</View>
        </Fragment>
      ))}
    </View>
  );
}

/** Dòng "nhãn — giá trị". */
export function Row({ label, value, color, children }: { label: string; value?: string | null; color?: string; children?: ReactNode }) {
  return (
    <View style={styles.row}>
      <AppText color={colors.muted} style={styles.label}>
        {label}
      </AppText>
      {children ?? (
        <AppText weight={600} color={color} align="right" style={styles.value}>
          {value || '—'}
        </AppText>
      )}
    </View>
  );
}

/** Dòng hai tầng: tiêu đề đậm, chú thích bên dưới, phần phụ bên phải. */
export function DetailRow({ title, detail, detailColor = colors.muted, children }: { title: string; detail?: string | null; detailColor?: string; children?: ReactNode }) {
  return (
    <View style={styles.row}>
      <View style={styles.main}>
        <AppText weight={600}>{title}</AppText>
        {detail ? (
          <AppText size={13.5} color={detailColor}>
            {detail}
          </AppText>
        ) : null}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  item: { paddingVertical: rs(10) },
  first: { paddingTop: 0 },
  last: { paddingBottom: 0 },
  line: { borderTopWidth: 1, borderTopColor: colors.line },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: rs(10) },
  label: { flexShrink: 0, maxWidth: '65%' },
  value: { flexShrink: 1 },
  main: { flex: 1 },
});

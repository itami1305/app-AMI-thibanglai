import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { colors, rs, useRoleTheme } from '@/theme';

interface Props {
  title: string;
  text?: string | null;
  /** Dòng chữ nhỏ phía trên; "pill" thì nằm trong nền hồng. */
  kicker?: string;
  pill?: boolean;
  align?: 'left' | 'center';
}

export function PageTitle({ title, text, kicker, pill, align = 'left' }: Props) {
  const { accent, light } = useRoleTheme();
  return (
    <View style={styles.box}>
      {kicker ? (
        <View style={[pill && [styles.pill, { backgroundColor: light }], { alignSelf: align === 'center' ? 'center' : 'flex-start' }]}>
          <AppText size={12} weight={700} color={accent}>
            {kicker.toLocaleUpperCase('vi')}
          </AppText>
        </View>
      ) : null}
      <AppText accessibilityRole="header" size={26} weight={700} align={align} color="#111827" style={styles.title}>
        {title}
      </AppText>
      {text ? (
        <AppText size={15} color={colors.muted} align={align} style={styles.text}>
          {text}
        </AppText>
      ) : null}
    </View>
  );
}

/** Tiêu đề khối ở trang chủ: chữ đỏ in hoa. */
export function BlockTitle({ title }: { title: string }) {
  return (
    <AppText accessibilityRole="header" size={19} weight={700} color="#ab0000" style={styles.block}>
      {title.toLocaleUpperCase('vi')}
    </AppText>
  );
}

const styles = StyleSheet.create({
  box: { gap: rs(8) },
  pill: { borderRadius: rs(20), paddingHorizontal: rs(14), paddingVertical: rs(5) },
  title: { lineHeight: rs(34) },
  text: { lineHeight: rs(23) },
  block: { marginBottom: rs(14), lineHeight: rs(25) },
});

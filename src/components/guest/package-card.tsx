import { StyleSheet, View } from 'react-native';

import type { CoursePackage } from '@/api/guest';
import { AppText } from '@/components/ui/app-text';
import { colors, rs, useRoleTheme } from '@/theme';
import { money } from '@/utils/format';
import { GuestButton } from './guest-button';

/** Một gói học; gói đầu dùng dấu ✓, các gói sau dùng dấu + vì gồm thêm quyền lợi. */
export function PackageCard({ item, first, onPress }: { item: CoursePackage; first: boolean; onPress: () => void }) {
  const { accent } = useRoleTheme();
  const dark = item.theme === 'dark';
  const text = dark ? colors.white : '#303030';
  const strong = item.featured ? accent : text;
  return (
    <View style={[styles.card, dark && styles.dark, item.featured && { borderColor: accent }]}>
      {item.featured ? (
        <View style={[styles.badge, { backgroundColor: accent }]}>
          <AppText size={11} weight={700} color={colors.white}>
            Đề xuất
          </AppText>
        </View>
      ) : null}
      <AppText size={21} weight={700} color={strong}>{`Gói ${item.name}`}</AppText>
      {item.description ? (
        <AppText size={13} color={text}>
          {item.description}
        </AppText>
      ) : null}
      <View>
        <AppText size={24} weight={700} color={strong}>
          {money(item.price.amount)}
        </AppText>
        <AppText size={13} weight={600} color={strong}>
          / khóa
        </AppText>
      </View>
      <GuestButton title="Đăng ký tư vấn" size={14} variant={dark ? 'white' : item.featured ? 'red' : 'dark'} onPress={onPress} />
      {(item.benefit_groups ?? []).map((group, index) =>
        group.items?.length ? (
          <View key={group.label || index} style={styles.group}>
            {group.label ? (
              <AppText size={11.5} weight={700} color={text}>
                {group.label.toLocaleUpperCase('vi')}
              </AppText>
            ) : null}
            {group.items.map((benefit) => (
              <View key={benefit} style={styles.benefit}>
                <AppText size={13} weight={700} color={strong}>
                  {first && index === 0 ? '✓' : '+'}
                </AppText>
                <AppText size={13} color={text} style={styles.fill}>
                  {benefit}
                </AppText>
              </View>
            ))}
          </View>
        ) : null,
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: rs(290), marginTop: rs(12), padding: rs(22), gap: rs(12), borderRadius: rs(12), borderWidth: 2, borderColor: '#dedede', backgroundColor: colors.white },
  dark: { backgroundColor: '#121212', borderColor: '#121212' },
  badge: { position: 'absolute', top: rs(-13), right: rs(18), borderRadius: rs(20), paddingHorizontal: rs(12), paddingVertical: rs(4) },
  group: { gap: rs(7), marginTop: rs(2) },
  benefit: { flexDirection: 'row', gap: rs(7) },
  fill: { flex: 1 },
});

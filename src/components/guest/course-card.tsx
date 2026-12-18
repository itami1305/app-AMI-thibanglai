import { StyleSheet, View } from 'react-native';

import type { Course } from '@/api/guest';
import { AppText } from '@/components/ui/app-text';
import { FaIcon } from '@/components/ui/fa-icon';
import { cardShadow, colors, rs, useRoleTheme } from '@/theme';
import { money } from '@/utils/format';
import { GuestButton } from './guest-button';

export function CourseCard({ course, onPress }: { course: Course; onPress: () => void }) {
  const { accent } = useRoleTheme();
  return (
    <View style={[styles.card, course.featured && { borderColor: accent, borderWidth: 2 }]}>
      {course.featured ? (
        <View style={[styles.ribbon, { backgroundColor: accent }]}>
          <FaIcon name="star" size={12} color={colors.white} />
          <AppText size={11.5} weight={700} color={colors.white}>
            KHÓA HỌC ĐƯỢC ĐĂNG KÝ NHIỀU NHẤT
          </AppText>
        </View>
      ) : null}
      <View style={styles.head}>
        {course.kicker ? (
          <AppText size={12} weight={700} color={accent}>
            {course.kicker.toLocaleUpperCase('vi')}
          </AppText>
        ) : null}
        <AppText size={22} weight={700} color="#111827">
          {course.title}
        </AppText>
        {course.price_from ? (
          <View style={styles.price}>
            <AppText size={27} weight={700} color={accent}>
              {money(course.price_from.amount)}
            </AppText>
            <AppText size={13} color={colors.muted}>
              / từ (giá minh họa)
            </AppText>
          </View>
        ) : null}
      </View>
      <View style={styles.body}>
        {(course.features ?? []).map((feature) => (
          <View key={feature} style={styles.feature}>
            <View style={styles.check}>
              <FaIcon name="circle-check" size={14} color={accent} />
            </View>
            <AppText size={14} color="#374151" style={styles.fill}>
              {feature}
            </AppText>
          </View>
        ))}
        <GuestButton title={course.button_label} variant={course.featured ? 'red' : 'outline'} onPress={onPress} style={styles.button} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.white, borderRadius: rs(16), borderWidth: 1, borderColor: '#e5e7eb', overflow: 'hidden', ...cardShadow },
  ribbon: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: rs(6), paddingVertical: rs(7) },
  head: { padding: rs(20), gap: rs(4), borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  price: { flexDirection: 'row', alignItems: 'baseline', gap: rs(6), marginTop: rs(8) },
  body: { padding: rs(20), gap: rs(12) },
  feature: { flexDirection: 'row', gap: rs(10) },
  check: { paddingTop: rs(3) },
  fill: { flex: 1 },
  button: { marginTop: rs(8) },
});

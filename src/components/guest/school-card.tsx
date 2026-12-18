import { Pressable, StyleSheet, View } from 'react-native';

import type { School } from '@/api/guest';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { FaIcon, type FaIconName } from '@/components/ui/fa-icon';
import { colors, rs, useRoleTheme } from '@/theme';
import { callPhone, openMap } from '@/utils/links';
import { GuestButton } from './guest-button';

function Line({ icon, text, onPress }: { icon: FaIconName; text: string; onPress?: () => void }) {
  const { accent } = useRoleTheme();
  return (
    <Pressable accessibilityRole={onPress ? 'link' : undefined} disabled={!onPress} onPress={onPress} hitSlop={rs(6)} style={styles.line}>
      <View style={styles.icon}>
        <FaIcon name={icon} size={15} color={accent} />
      </View>
      <AppText size={14} color={colors.muted} style={styles.fill}>
        {text}
      </AppText>
    </Pressable>
  );
}

export function SchoolCard({ school, onRegister }: { school: School; onRegister: () => void }) {
  const { accent, light } = useRoleTheme();
  const { phone, address } = school;
  return (
    <Card style={styles.card}>
      <View style={[styles.type, { backgroundColor: light }]}>
        <AppText size={12} weight={600} color={accent}>
          {school.type_label}
        </AppText>
      </View>
      <AppText size={17} weight={700} color="#111827">
        {school.name}
      </AppText>
      {address ? <Line icon="location-dot" text={address} onPress={() => openMap(`${school.name}, ${address}`)} /> : null}
      {phone ? <Line icon="phone" text={phone} onPress={() => callPhone(phone)} /> : null}
      {school.license_classes.length > 0 ? <Line icon="car" text={`Hạng ${school.license_classes.join(', ')}`} /> : null}
      <GuestButton title="Đăng ký học tại trường này" size={14} onPress={onRegister} style={styles.button} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: rs(10), padding: rs(20) },
  type: { alignSelf: 'flex-start', borderRadius: rs(20), paddingHorizontal: rs(10), paddingVertical: rs(4) },
  line: { flexDirection: 'row', gap: rs(8) },
  icon: { width: rs(20), paddingTop: rs(3), alignItems: 'center' },
  fill: { flex: 1 },
  button: { marginTop: rs(6) },
});

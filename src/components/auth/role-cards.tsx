import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, View } from 'react-native';

import type { Role } from '@/api/types';
import { AppText } from '@/components/ui/app-text';
import { colors, rs } from '@/theme';

const cards = [
  { role: 'student', label: 'HỌC VIÊN', border: '#ffb100', gradient: ['#fff5de', '#feecca', '#fff6e2'], ribbon: require('@assets/images/rib-vang.webp'), ribbonText: '#1c1200', person: require('@assets/images/nguoi-hv.webp'), flex: 166 },
  { role: 'teacher', label: 'GIÁO VIÊN', border: '#d02d2f', gradient: ['#fff1f0', '#fde3e2', '#fff3f2'], ribbon: require('@assets/images/rib-do.webp'), ribbonText: colors.white, person: require('@assets/images/nguoi-gv.webp'), flex: 175 },
] as const;

export function RoleCards({ role, onChange }: { role: Role; onChange: (role: Role) => void }) {
  return (
    <View style={styles.row} accessibilityRole="radiogroup">
      {cards.map((card) => {
        const on = card.role === role;
        return (
          <Pressable key={card.role} accessibilityRole="radio" accessibilityLabel={card.label} accessibilityState={{ checked: on }} onPress={() => onChange(card.role)} style={{ flex: card.flex }}>
            <LinearGradient colors={on ? card.gradient : ['#ffffff', '#ffffff', '#ffffff']} style={[styles.card, on ? { borderWidth: 2.4, borderColor: card.border } : styles.off]}>
              <Image source={card.person} style={styles.person} contentFit="contain" />
              <AppText size={16.2} weight={700} color={colors.strong} numberOfLines={1}>
                {card.label}
              </AppText>
            </LinearGradient>
            <View style={styles.ribbon}>
              <Image source={card.ribbon} style={StyleSheet.absoluteFill} contentFit="fill" />
              <AppText size={12.2} weight={600} color={card.ribbonText}>
                Chế độ
              </AppText>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: rs(9), marginTop: rs(6), marginBottom: rs(4) },
  card: { height: rs(69), borderRadius: rs(9), flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: rs(9), paddingTop: rs(9) },
  off: { borderWidth: 1, borderColor: '#d9dce3' },
  person: { width: rs(37), height: rs(39) },
  ribbon: { position: 'absolute', top: rs(-8), alignSelf: 'center', width: rs(95), height: rs(23.5), alignItems: 'center', justifyContent: 'center' },
});

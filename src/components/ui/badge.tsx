import { StyleSheet, View } from 'react-native';

import type { BookingStatus } from '@/api/types';
import { colors, rs } from '@/theme';
import { AppText } from './app-text';

export type Tone = 'wait' | 'ok' | 'bad' | 'none';

const tones: Record<Tone, [string, string]> = {
  wait: [colors.amberLight, colors.amber],
  ok: [colors.greenLight, '#2a7d46'],
  bad: [colors.redLight, colors.red],
  none: [colors.disabled, colors.muted],
};

export const bookingTone = (status: BookingStatus): Tone =>
  status === 'pending' ? 'wait' : status === 'confirmed' || status === 'completed' ? 'ok' : status === 'absent' ? 'bad' : 'none';

export function Badge({ label, tone }: { label: string; tone: Tone }) {
  const [background, color] = tones[tone];
  return (
    <View style={[styles.badge, { backgroundColor: background }]}>
      <AppText size={12} weight={600} color={color}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({ badge: { borderRadius: rs(5), paddingHorizontal: rs(6), paddingVertical: rs(1.5), alignSelf: 'center' } });

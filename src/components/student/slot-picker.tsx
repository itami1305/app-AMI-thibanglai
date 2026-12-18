import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, View } from 'react-native';

import type { TrainingSession } from '@/api/types';
import { AppText } from '@/components/ui/app-text';
import { colors, rs, useRoleTheme } from '@/theme';
import { timeRange } from '@/utils/format';

export function SlotPicker({ sessions, value, onChange }: { sessions: TrainingSession[]; value: number | null; onChange: (id: number) => void }) {
  const { accent } = useRoleTheme();
  return (
    <View style={styles.grid}>
      {sessions.map((session) => {
        const seats = session.seats_left ?? 0;
        const full = seats <= 0;
        const on = session.id === value;
        return (
          <Pressable
            key={session.id}
            accessibilityRole="radio"
            accessibilityState={{ checked: on, disabled: full }}
            disabled={full}
            onPress={() => onChange(session.id)}
            style={[styles.slot, full && styles.full, on && { borderColor: accent, borderWidth: 1.6, borderLeftWidth: rs(7) }]}>
            <LinearGradient colors={on ? ['#fff9ea', '#fff5df', '#fffaec'] : ['transparent', 'transparent']} style={styles.body}>
              <AppText size={15} weight={700} color={full ? colors.faint : colors.text}>
                {timeRange(session.starts_at, session.ends_at)}
              </AppText>
              <AppText size={13} color={full ? colors.faint : colors.muted} numberOfLines={1}>
                {session.type_label}
              </AppText>
              <AppText size={13} weight={600} color={full ? colors.faint : colors.amber}>
                {full ? 'Đầy' : `Còn ${seats} chỗ`}
              </AppText>
            </LinearGradient>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: rs(10) },
  slot: { width: '48.5%', minHeight: rs(72), borderRadius: rs(9), borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, overflow: 'hidden' },
  full: { backgroundColor: colors.disabled },
  body: { flex: 1, paddingHorizontal: rs(11), paddingVertical: rs(8), justifyContent: 'center' },
});

import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { colors, rs, useRoleTheme } from '@/theme';

interface Props {
  number: number;
  text: string;
  state: 'idle' | 'chosen' | 'correct' | 'wrong';
  disabled?: boolean;
  onPress: () => void;
}

export function AnswerOption({ number, text, state, disabled, onPress }: Props) {
  const { accent, light, deep } = useRoleTheme();
  const look = {
    idle: null,
    chosen: { borderColor: accent, backgroundColor: light, borderLeftWidth: rs(7) },
    correct: { borderColor: colors.green, backgroundColor: colors.greenLight, borderLeftWidth: rs(7) },
    wrong: { borderColor: '#c72628', backgroundColor: colors.redLight, borderLeftWidth: rs(7) },
  }[state];
  const note = state === 'correct' ? ', đáp án đúng' : state === 'wrong' ? ', bạn chọn sai' : '';

  return (
    <Pressable accessibilityRole="radio" accessibilityLabel={`${number}. ${text}${note}`} accessibilityState={{ checked: state === 'chosen' || state === 'wrong', disabled }} disabled={disabled} onPress={onPress} style={[styles.option, look]}>
      <View style={[styles.number, { backgroundColor: light }]}>
        <AppText weight={700} color={deep}>
          {number}
        </AppText>
      </View>
      <AppText size={15} style={styles.text}>
        {text}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: { minHeight: rs(52), flexDirection: 'row', alignItems: 'center', gap: rs(11), borderRadius: rs(9), borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, paddingHorizontal: rs(12), paddingVertical: rs(9) },
  number: { width: rs(28), height: rs(28), borderRadius: rs(6), alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1 },
});

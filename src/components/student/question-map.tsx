import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Section } from '@/components/ui/card';
import { colors, rs, useRoleTheme } from '@/theme';

type Item = 'empty' | 'answered' | 'correct' | 'wrong';
const labels: Record<Item, string> = { empty: 'chưa làm', answered: 'đã làm', correct: 'đúng', wrong: 'sai' };

/** Bảng số câu để nhảy nhanh. */
export function QuestionMap({ title, items, current, onSelect }: { title: string; items: Item[]; current: number; onSelect: (index: number) => void }) {
  const { light, accent } = useRoleTheme();
  const backgrounds: Record<Item, string> = { empty: colors.white, answered: light, correct: colors.greenLight, wrong: colors.redLight };
  return (
    <Section title={title}>
      <View style={styles.grid}>
        {items.map((item, index) => (
          <View key={index} style={styles.cell}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Câu ${index + 1}, ${labels[item]}`}
              onPress={() => onSelect(index)}
              style={[styles.box, { backgroundColor: backgrounds[item] }, index === current && { borderColor: accent, borderWidth: 2 }]}>
              <AppText size={13.5} weight={600} color={item === 'wrong' ? colors.red : item === 'correct' ? '#2a7d46' : colors.text}>
                {index + 1}
              </AppText>
            </Pressable>
          </View>
        ))}
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', margin: rs(-3) },
  cell: { width: `${100 / 7}%`, padding: rs(3) },
  box: { height: rs(40), borderRadius: rs(7), borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
});

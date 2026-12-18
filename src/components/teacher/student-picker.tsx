import { Pressable, StyleSheet, View } from 'react-native';

import type { SessionStudent } from '@/api/teacher';
import { AppText } from '@/components/ui/app-text';
import { LinkButton } from '@/components/ui/link-button';
import { colors, rs, useRoleTheme } from '@/theme';
import { groupByCourse, theoryNote } from '@/utils/sessions';

interface Props {
  students: SessionStudent[];
  selected: number[];
  onChange: (ids: number[]) => void;
}

/** Chọn học viên xếp vào ca, gom theo khóa để chọn cả khóa một lần. */
export function StudentPicker({ students, selected, onChange }: Props) {
  const { accent, onAccent } = useRoleTheme();
  if (students.length === 0) return <AppText color={colors.muted}>Trường chưa có học viên đang học thuộc hạng bạn dạy.</AppText>;

  const toggle = (id: number) => onChange(selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]);
  const toggleAll = (ids: number[], all: boolean) => onChange(all ? selected.filter((id) => !ids.includes(id)) : [...new Set([...selected, ...ids])]);

  return (
    <View style={styles.list}>
      {groupByCourse(students).map(({ course, items }) => {
        const ids = items.map(({ id }) => id);
        const all = ids.every((id) => selected.includes(id));
        return (
          <View key={course}>
            <View style={styles.head}>
              <AppText weight={700} style={styles.main}>{`${course} (${items.length})`}</AppText>
              <LinkButton title={all ? 'Bỏ chọn' : 'Chọn cả khóa'} onPress={() => toggleAll(ids, all)} />
            </View>
            {items.map((student) => {
              const on = selected.includes(student.id);
              return (
                <Pressable key={student.id} accessibilityRole="checkbox" accessibilityLabel={student.name} accessibilityState={{ checked: on }} onPress={() => toggle(student.id)} style={styles.row}>
                  <View style={[styles.box, on && { backgroundColor: accent, borderColor: accent }]}>
                    {on ? (
                      <AppText size={13} weight={700} color={onAccent}>
                        ✓
                      </AppText>
                    ) : null}
                  </View>
                  <View style={styles.main}>
                    <AppText weight={600}>{student.name}</AppText>
                    <AppText size={13} color={student.needs_theory ? colors.red : colors.muted}>
                      {theoryNote(student)}
                    </AppText>
                  </View>
                </Pressable>
              );
            })}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: rs(6) },
  head: { flexDirection: 'row', alignItems: 'center' },
  main: { flex: 1 },
  row: { minHeight: rs(52), flexDirection: 'row', alignItems: 'center', gap: rs(11), borderTopWidth: 1, borderTopColor: colors.line, paddingVertical: rs(6) },
  box: { width: rs(24), height: rs(24), borderRadius: rs(6), borderWidth: 1.4, borderColor: '#8f98a5', alignItems: 'center', justifyContent: 'center' },
});

import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, rs, useRoleTheme } from '@/theme';
import { AppText } from './app-text';
import { FieldError } from './field-error';
import { Icon } from './icon';
import { Sheet } from './sheet';
import { TextField } from './text-field';

interface Props {
  label: string;
  value: string | null;
  onChange: (value: string) => void;
  options: { value: string; label: string; detail?: string }[];
  error?: string;
}

const plain = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();

/** Ô chọn mở bảng trượt; danh sách dài có ô tìm (không cần gõ dấu). */
export function SelectField({ label, value, onChange, options, error }: Props) {
  const { accent } = useRoleTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const found = options.filter((option) => plain(`${option.label} ${option.detail ?? ''}`).includes(plain(query.trim())));

  const choose = (next: string) => {
    onChange(next);
    setOpen(false);
    setQuery('');
  };

  return (
    <View style={styles.field}>
      <AppText weight={600}>{label}</AppText>
      <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={() => setOpen(true)} style={[styles.box, error ? styles.invalid : null]}>
        <AppText size={15} color={value ? colors.text : '#666668'} style={styles.text}>
          {options.find((option) => option.value === value)?.label ?? 'Chọn'}
        </AppText>
        <Icon name="phai" size={18} color={colors.muted} />
      </Pressable>
      <FieldError message={error} />
      <Sheet visible={open} title={label} onClose={() => setOpen(false)}>
        {options.length > 8 ? <TextField placeholder="Tìm" value={query} onChangeText={setQuery} /> : null}
        {found.length === 0 ? <AppText color={colors.muted}>Không có kết quả.</AppText> : null}
        {found.map((option) => (
          <Pressable key={option.value} accessibilityRole="button" onPress={() => choose(option.value)} style={[styles.option, option.value === value && { borderColor: accent }]}>
            <AppText weight={600}>{option.label}</AppText>
            {option.detail ? (
              <AppText size={13} color={colors.muted}>
                {option.detail}
              </AppText>
            ) : null}
          </Pressable>
        ))}
      </Sheet>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: rs(5) },
  box: { minHeight: rs(46), borderWidth: 1.2, borderRadius: rs(8), borderColor: colors.inputBorder, backgroundColor: colors.white, paddingHorizontal: rs(12), flexDirection: 'row', alignItems: 'center' },
  invalid: { borderColor: colors.red },
  text: { flex: 1 },
  option: { minHeight: rs(46), justifyContent: 'center', borderWidth: 1.2, borderColor: colors.border, borderRadius: rs(8), paddingHorizontal: rs(12), paddingVertical: rs(6) },
});

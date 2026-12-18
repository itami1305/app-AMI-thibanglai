import { useState } from 'react';

import { maskDigits } from '@/utils/format';
import { PickerButton } from './picker-button';
import { TextField } from './text-field';
import { TimeSheet } from './time-sheet';

interface Props {
  label: string;
  /** Dạng 08:00. */
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
}

/** Ô giờ: gõ số (tự chèn dấu ":") hoặc bấm biểu tượng đồng hồ để chọn. */
export function TimeField({ label, value, onChange, placeholder = '08:00', error }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <TextField
        label={label}
        placeholder={placeholder}
        keyboardType="number-pad"
        value={value}
        onChangeText={(text) => onChange(maskDigits(text, [2, 2], ':'))}
        error={error}
        right={<PickerButton icon="dongho" label={`Mở bảng chọn giờ: ${label}`} onPress={() => setOpen(true)} />}
      />
      <TimeSheet
        visible={open}
        title={label}
        value={value}
        onClose={() => setOpen(false)}
        onChange={(time) => {
          onChange(time);
          setOpen(false);
        }}
      />
    </>
  );
}

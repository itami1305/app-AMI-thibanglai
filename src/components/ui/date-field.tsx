import { useState } from 'react';

import { fullDate, maskDigits, parseDate } from '@/utils/format';
import { CalendarSheet } from './calendar-sheet';
import { PickerButton } from './picker-button';
import { TextField } from './text-field';

interface Props {
  label: string;
  /** Dạng 17/12/2026. */
  value: string;
  onChange: (value: string) => void;
  error?: string;
  /** Ngày sớm nhất chọn được trên lịch, YYYY-MM-DD. */
  min?: string;
}

/** Ô ngày: gõ số (tự chèn dấu "/") hoặc bấm biểu tượng để chọn trên lịch. */
export function DateField({ label, value, onChange, error, min }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <TextField
        label={label}
        placeholder="17/12/2026"
        keyboardType="number-pad"
        value={value}
        onChangeText={(text) => onChange(maskDigits(text, [2, 2, 4], '/'))}
        error={error}
        right={<PickerButton icon="lich" label={`Chọn ${label.toLowerCase()} trên lịch`} onPress={() => setOpen(true)} />}
      />
      <CalendarSheet
        visible={open}
        title={label}
        value={parseDate(value)}
        min={min}
        onClose={() => setOpen(false)}
        onChange={(day) => {
          onChange(fullDate(day));
          setOpen(false);
        }}
      />
    </>
  );
}

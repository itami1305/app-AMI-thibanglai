import { useState } from 'react';

import { isTime } from '@/utils/format';
import { AppText } from './app-text';
import { Button } from './button';
import { Choice } from './choice';
import { FormFooter } from './form-footer';
import { Sheet } from './sheet';

interface PickerProps {
  /** Giờ đang chọn, HH:MM. */
  value: string;
  onChange: (time: string) => void;
}

interface Props extends PickerProps {
  visible: boolean;
  title: string;
  onClose: () => void;
}

const steps = (count: number, size: number) =>
  Array.from({ length: count }, (_, index) => {
    const text = String(index * size).padStart(2, '0');
    return { value: text, label: text };
  });
const hours = steps(24, 1);
const minutes = steps(12, 5);

/** Bảng chọn giờ và phút (cách 5 phút); phút lẻ thì gõ thẳng vào ô. */
export function TimeSheet({ visible, title, onClose, ...picker }: Props) {
  return (
    <Sheet visible={visible} title={title} onClose={onClose}>
      <TimePicker {...picker} />
    </Sheet>
  );
}

/** Nằm trong bảng trượt nên mỗi lần mở lại bắt đầu từ giờ đang có trong ô. */
function TimePicker({ value, onChange }: PickerProps) {
  const [hour, setHour] = useState(isTime(value) ? value.slice(0, 2) : null);
  const [minute, setMinute] = useState(isTime(value) ? value.slice(3) : '00');

  return (
    <>
      <AppText weight={600}>Giờ</AppText>
      <Choice columns={6} options={hours} selected={hour ? [hour] : []} onToggle={setHour} />
      <AppText weight={600}>Phút</AppText>
      <Choice columns={6} options={minutes} selected={[minute]} onToggle={setMinute} />
      <FormFooter>
        <Button title={hour ? `CHỌN ${hour}:${minute}` : 'CHỌN GIỜ'} disabled={!hour} onPress={() => hour && onChange(`${hour}:${minute}`)} />
      </FormFooter>
    </>
  );
}

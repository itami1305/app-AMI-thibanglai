import { useState } from 'react';

import { AppText } from './app-text';
import { Button } from './button';
import { Sheet } from './sheet';
import { TextField } from './text-field';

interface Props {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  /** Có nhãn thì bắt buộc nhập lý do. */
  reasonLabel?: string;
  busy?: boolean;
  onConfirm: (reason: string) => void;
  onClose: () => void;
}

/** Hỏi lại trước thao tác khó hoàn tác. */
export function ConfirmSheet({ visible, title, message, confirmLabel, reasonLabel, busy, onConfirm, onClose }: Props) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState<string>();

  const confirm = () => {
    if (reasonLabel && !reason.trim()) return setError('Cần nhập lý do.');
    setError(undefined);
    onConfirm(reason.trim());
  };

  return (
    <Sheet visible={visible} title={title} onClose={onClose} closeLabel="QUAY LẠI">
      <AppText>{message}</AppText>
      {reasonLabel ? <TextField label={reasonLabel} value={reason} onChangeText={setReason} multiline maxLength={300} error={error} /> : null}
      <Button title={confirmLabel} busy={busy} onPress={confirm} />
    </Sheet>
  );
}

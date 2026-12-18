import type { ProgressPart, VolumeState } from '@/api/types';
import type { Tone } from '@/components/ui/badge';
import { number } from './format';

/** "450/810 km"; chưa có mốc thì chỉ ghi số đã đạt. */
export const partValue = ({ value, target, unit }: ProgressPart) => (target === null ? `${number(value)} ${unit}` : `${number(value)}/${number(target)} ${unit}`);

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const tones: Record<VolumeState, Tone> = { enough: 'ok', unchecked: 'wait', near: 'wait', short: 'bad', unset: 'none' };
export const volumeTone = (state: VolumeState | null): Tone => (state ? tones[state] : 'none');

/** Phần còn thiếu và nguồn số liệu, viết dưới thanh tiến độ. */
export function partNote({ value, target, required, unit, official }: ProgressPart): string {
  const source = value > 0 && !official ? 'giáo viên ghi, chưa đối chiếu' : null;
  if (required === null || target === null) return source ? capitalize(source) : 'Chỉ theo dõi';
  const minimum = required < target ? `Cần đạt ${number(required)} ${unit}` : null;
  const missing = value < required ? `còn thiếu ${number(required - value)} ${unit}` : null;
  const text = [minimum, missing, source].filter(Boolean).join(', ');
  return capitalize(text);
}

/** Chỉ tiêu gọn cho thẻ trang chủ: chỉ lấy mục có mức tối thiểu. */
export const requiredParts = (parts: ProgressPart[]) => parts.filter((part) => part.target !== null);

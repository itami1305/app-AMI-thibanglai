import type { ProgressPart } from '@/api/types';
import { partNote, partValue, requiredParts, volumeTone } from '../progress';

const part = (change: Partial<ProgressPart>): ProgressPart => ({
  key: 'theory_hours', label: 'Lý thuyết', value: 91, target: 152, required: 106.4, unit: 'giờ', percent: 85, official: true, state: 'near', state_label: 'Sắp đủ', ...change,
});

it('ghi rõ mức phải đạt, phần thiếu và nguồn số liệu', () => {
  expect(partValue(part({}))).toBe('91/152 giờ');
  expect(partNote(part({}))).toBe('Cần đạt 106,4 giờ, còn thiếu 15,4 giờ');
  expect(partNote(part({ value: 700, target: 810, required: 810, unit: 'km', official: false }))).toBe('Còn thiếu 110 km, giáo viên ghi, chưa đối chiếu');
  expect(partNote(part({ value: 810, target: 810, required: 810 }))).toBe('');
});

it('hiện được chỉ tiêu mới mà app chưa biết trước', () => {
  const tracked = part({ key: 'chi_tieu_moi', label: 'Chỉ tiêu mới', value: 0, target: null, required: null, percent: null, state: null });
  expect(partValue(tracked)).toBe('0 giờ');
  expect(partNote(tracked)).toBe('Chỉ theo dõi');
  expect(volumeTone(tracked.state)).toBe('none');
  expect(requiredParts([part({}), tracked])).toHaveLength(1);
});

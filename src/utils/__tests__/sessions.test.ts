import type { SessionStudent } from '@/api/teacher';
import { groupByCourse, theoryNote } from '../sessions';

const student = (id: number, extra: Partial<SessionStudent> = {}): SessionStudent => ({
  id,
  name: `HV ${id}`,
  license_class: 'B',
  course_code: 'K01',
  theory: { value: 3, required: 106.4 },
  next_theory_at: null,
  needs_theory: true,
  ...extra,
});

test('gom theo khóa, người chưa có lịch lý thuyết đứng trước', () => {
  const groups = groupByCourse([student(1, { needs_theory: false }), student(2), student(3, { course_code: null })]);
  expect(groups.map(({ course, items }) => [course, items.map(({ id }) => id)])).toEqual([
    ['Khóa K01', [2, 1]],
    ['Hạng B, chưa có khóa', [3]],
  ]);
});

test('ghi chú nói rõ số giờ và lịch lý thuyết', () => {
  expect(theoryNote(student(1))).toBe('Lý thuyết 3/106,4 giờ • chưa có lịch');
  expect(theoryNote(student(1, { theory: null }))).toBe('Lý thuyết chưa có định mức • chưa có lịch');
  expect(theoryNote(student(1, { needs_theory: false, next_theory_at: '2026-12-19T08:00:00+07:00' }))).toContain('học 08:00');
});

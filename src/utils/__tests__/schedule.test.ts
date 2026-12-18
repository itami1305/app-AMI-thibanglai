import type { ExamSchedule } from '@/api/guest';
import { monthLabel, scheduleFilters } from '../schedule';

const item = (id: number, date: string, province: string | null, license_classes: string[]): ExamSchedule => ({ id, date, province, license_classes, center: `TT ${id}`, address: null });
const all = [item(1, '2026-12-20', 'Hải Phòng', ['B', 'A1']), item(2, '2027-01-05', 'Đà Nẵng', ['B']), item(3, '2027-01-09', null, ['C1'])];

it('lọc lịch thi theo hạng, tháng và tỉnh', () => {
  const none = { licenseClass: '', month: '', province: '' };
  expect(scheduleFilters(all, none).items).toHaveLength(3);
  expect(scheduleFilters(all, { ...none, licenseClass: 'B', month: '2027-01' }).items.map(({ id }) => id)).toEqual([2]);
  expect(scheduleFilters(all, { ...none, province: 'Hải Phòng' }).items.map(({ id }) => id)).toEqual([1]);
});

it('danh sách lựa chọn lấy từ toàn bộ lịch, không trùng', () => {
  const { classes, months, provinces } = scheduleFilters(all, { licenseClass: 'C1', month: '', province: '' });
  expect(classes).toEqual(['A1', 'B', 'C1']);
  expect(months).toEqual(['2026-12', '2027-01']);
  expect(provinces).toHaveLength(2);
  expect(monthLabel('2027-01')).toBe('Tháng 1/2027');
});

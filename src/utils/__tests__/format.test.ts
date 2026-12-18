import { resolveApiUrl } from '@/config/env';
import { addDays, addMonths, clock, compareVersions, dayLabel, initial, isTime, maskDigits, money, monthDays, number, parseDate, parseNumber, today } from '../format';
import { validateSession } from '../session-form';

it('đọc ngày giờ theo giờ Việt Nam', () => {
  expect(dayLabel('2026-12-17T08:00:00+07:00')).toBe('Thứ Năm, 17/12');
  expect(today(Date.parse('2026-12-16T18:30:00Z'))).toBe('2026-12-17');
  expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
});

it('xếp lịch tháng từ Thứ Hai', () => {
  const december = monthDays('2026-12-17');
  expect(december.slice(0, 2)).toEqual([null, '2026-12-01']);
  expect(december).toHaveLength(32);
  expect(monthDays('2028-02-10').at(-1)).toBe('2028-02-29');
  expect(addMonths('2026-12-31', 1)).toBe('2027-01-01');
  expect(addMonths('2026-01-31', -1)).toBe('2025-12-01');
});

it('viết số và tiền kiểu Việt Nam', () => {
  expect(money(15000000)).toBe('15.000.000đ');
  expect(number(1234.56)).toBe('1.234,6');
  expect(clock(125)).toBe('02:05');
  expect(initial('Nguyễn Văn Ánh')).toBe('Á');
});

it('kiểm tra dữ liệu nhập', () => {
  expect(parseNumber('1,5')).toBe(1.5);
  expect(parseNumber('1,5h')).toBeNull();
  expect(parseDate('29/02/2028')).toBe('2028-02-29');
  expect(parseDate('31/02/2026')).toBeNull();
  expect(isTime('24:00')).toBe(false);
  expect(maskDigits('17122026', [2, 2, 4], '/')).toBe('17/12/2026');
  expect(maskDigits('08:0', [2, 2], ':')).toBe('08:0');
});

it('so phiên bản theo số', () => {
  expect(compareVersions('1.9.0', '1.10.0')).toBeLessThan(0);
  expect(compareVersions('1.0.0', '1.0')).toBe(0);
});

it('đổi localhost sang IP máy phát triển trên điện thoại', () => {
  expect(resolveApiUrl('http://localhost:8300/', '192.168.1.5:8081', false)).toBe('http://192.168.1.5:8300');
  expect(resolveApiUrl('http://localhost:8300', '192.168.1.5:8081', true)).toBe('http://localhost:8300');
  expect(resolveApiUrl('https://ami.vn', '192.168.1.5:8081', false)).toBe('https://ami.vn');
});

it('kiểm tra form khai ca', () => {
  const form = { type: 'yard' as const, content: '', location: 'Sân 1', date: '17/12/2026', start: '08:00', end: '10:00', capacity: '1', cancel_hours: '12', student_ids: [] };
  expect(validateSession(form).body).toMatchObject({ date: '2026-12-17', capacity: 1, content: null });
  expect(validateSession({ ...form, type: 'theory', capacity: '40', student_ids: [1, 2] }).body).toMatchObject({ capacity: 40, student_ids: [1, 2] });
  expect(validateSession({ ...form, student_ids: [1, 2, 3, 4, 5, 6] }).errors.student_ids).toBeDefined();
  expect(validateSession({ ...form, end: '07:00', capacity: '9' }).errors).toMatchObject({ end: expect.any(String), capacity: expect.any(String) });
});

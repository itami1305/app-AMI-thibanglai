import type { Program } from '@/api/manager';
import { changeDuration, courseForm, nextCode, studentTotal, validateCourse, type CourseForm } from '../course-form';

const hours = { theory_hours: 40, practice_hours: 17, practice_km: 240 };
const programs: Program[] = [
  { value: 'B-MT', label: 'B số cơ khí', license_class: 'B', is_upgrade: false, is_motorcycle: false, max_days: 90, ...hours },
  { value: 'B>C', label: 'B lên C', license_class: 'C', is_upgrade: true, is_motorcycle: false, max_days: 60, ...hours },
];
const form: CourseForm = { ...courseForm({ registry_code: null }, []), code: ' 01003k27 0001 ', name: 'Khóa B', program: 'B-MT', starts: '10/01/2027', ends: '09/04/2027', classStudents: '20', remoteStudents: '0' };
const fields = (change: Partial<CourseForm>, savedCode?: string) => Object.keys(validateCourse({ ...form, ...change }, programs, savedCode).errors).sort();

test('khóa chỉ có phần bắt buộc vẫn lưu được', () => {
  expect(validateCourse(form, programs).body).toMatchObject({
    code: '01003K270001', name: 'Khóa B', status: 'upcoming', program: 'B-MT', starts_on: '2027-01-10', ends_on: '2027-04-09',
    class_theory_students: 20, remote_theory_students: 0, report_no: null, reported_on: null, decided_on: null, dat_starts_on: null, course_teachers: null, note: null, is_open: true,
  });
});

test('phần không bắt buộc được gửi đúng dạng', () => {
  const body = validateCourse({ ...form, decisionNo: '5/QĐ', decided_on: '05/01/2027', dat_starts_on: '01/02/2027', course_teachers: '15', teachers_in_use: '30', note: ' Tối ' }, programs).body;
  expect(body).toMatchObject({ decision_no: '5/QĐ', decided_on: '2027-01-05', dat_starts_on: '2027-02-01', course_teachers: 15, teachers_in_use: 30, note: 'Tối' });
  expect(validateCourse({ ...form, status: 'finished' }, programs).body?.is_open).toBe(false);
});

test('mã khóa đúng cấu trúc và đúng năm khai giảng, mã cũ không đổi thì giữ được', () => {
  for (const code of ['', 'B-K30', '01003K260001', '01003K270000']) expect(fields({ code })).toEqual(['code']);
  expect(fields({ code: 'K01' }, 'K01')).toEqual([]);
});

test('thời gian khóa không quá giới hạn của hạng', () => {
  expect(fields({ ends: '10/04/2027' })).toEqual(['ends_on']);
  expect(fields({ program: 'B>C', ends: '10/03/2027' })).toEqual([]);
  expect(fields({ program: 'B>C', ends: '11/03/2027' })).toEqual(['ends_on']);
  for (const ends of ['', '1', '10/01/2027']) expect(fields({ ends })).toEqual(['ends_on']);
});

test('báo lỗi theo từng ô', () => {
  expect(fields({ name: ' ' })).toEqual(['name']);
  expect(fields({ classStudents: '0' })).toEqual(['class_theory_students']);
  expect(fields({ classStudents: '', remoteStudents: '' })).toEqual(['class_theory_students', 'remote_theory_students']);
  expect(fields({ reportNo: '12/BC' })).toEqual(['reported_on']);
  expect(fields({ reportedOn: '11/01/2027' })).toEqual(['report_no']);
  expect(fields({ decisionNo: '5/QĐ' })).toEqual(['decided_on']);
  expect(fields({ decided_on: '05/01/2027' })).toEqual(['decision_no']);
  expect(fields({ theory_test_on: '10/04/2027', practice_test_on: '09/01/2027', exam_expected_on: '08/04/2027' })).toEqual(['exam_expected_on', 'practice_test_on', 'theory_test_on']);
  expect(fields({ basic_yard_on: '32/01/2027', course_vehicles: 'x' })).toEqual(['basic_yard_on', 'course_vehicles']);
  expect(fields({ course_teachers: '10', teachers_in_use: '9' })).toEqual(['teachers_in_use']);
});

test('số ngày và ngày bế giảng tự tính theo nhau', () => {
  expect(changeDuration(form, { days: '60' }).ends).toBe('10/03/2027');
  expect(changeDuration(form, { ends: '10/03/2027' }).days).toBe('60');
  expect(changeDuration({ ...form, starts: '', ends: '', days: '90' }, { starts: '10/01/2027' }).ends).toBe('09/04/2027');
  expect(changeDuration(form, { days: '' })).toMatchObject({ days: '', ends: form.ends });
});

test('gợi ý mã khóa kế tiếp khi trường đã có mã cơ sở', () => {
  const courses = [{ code: '01003K260007' }, { code: '01003K270001' }, { code: 'K01' }];
  expect(nextCode('01003', courses, '26')).toBe('01003K260008');
  expect(nextCode('01003', [], '27')).toBe('01003K270001');
  expect(nextCode(null, courses, '26')).toBe('');
});

test('tổng học viên và hình thức đào tạo', () => {
  expect(studentTotal({ classStudents: '20', remoteStudents: '5' })).toEqual({ total: 25, form: 'Tập trung và từ xa / tự học' });
  expect(studentTotal({ classStudents: '', remoteStudents: '5' }).form).toBe('Từ xa / tự học');
});

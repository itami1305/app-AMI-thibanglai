import type { Course, CourseCount, CourseDate, CourseInput, CourseStatus, Program, School } from '@/api/manager';
import { addDays, fullDate, parseDate, today } from './format';

const COURSE_DATES: CourseDate[] = ['decided_on', 'theory_test_on', 'practice_test_on', 'public_starts_on', 'roster_closes_on', 'basic_yard_on', 'dat_starts_on', 'figure_yard_on', 'exam_expected_on'];
const COURSE_COUNTS: CourseCount[] = ['course_teachers', 'teachers_in_use', 'course_vehicles', 'vehicles_in_use'];

export const COURSE_STATUSES: { value: CourseStatus; label: string }[] = [
  { value: 'draft', label: 'Nháp' },
  { value: 'upcoming', label: 'Sắp khai giảng' },
  { value: 'studying', label: 'Đang học' },
  { value: 'finished', label: 'Đã kết thúc' },
  { value: 'cancelled', label: 'Đã hủy' },
];
export const acceptsStudents = (status: CourseStatus) => status === 'upcoming' || status === 'studying';

export interface CourseForm extends Record<CourseDate, string>, Record<CourseCount, string> {
  code: string;
  name: string;
  status: CourseStatus;
  upgrade: boolean;
  program: string | null;
  starts: string;
  ends: string;
  days: string;
  classStudents: string;
  remoteStudents: string;
  reportNo: string;
  reportedOn: string;
  decisionNo: string;
  note: string;
  open: boolean;
}

const WRONG_DATE = 'Ngày cần đúng dạng 17/12/2026.';
const WRONG_COUNT = 'Cần là số nguyên từ 0.';
/** Mã cơ sở (5 số), K, 2 số cuối năm mở khóa, 4 số thứ tự: Phụ lục XXVII Thông tư 17/2026/TT-BXD. */
const CODE = /^\d{5}K(\d{2})(?!0000)\d{4}$/;

const clean = (code: string) => code.replace(/\s+/g, '').toUpperCase();
const count = (text: string) => (/^\d{1,4}$/.test(text.trim()) ? Number(text) : null);
const dateText = (iso: string | null | undefined) => (iso ? fullDate(iso) : '');
const fill = <K extends string, V>(keys: K[], value: (key: K) => V) => Object.fromEntries(keys.map((key) => [key, value(key)])) as Record<K, V>;

/** Số ngày của khóa, tính cả ngày khai giảng và bế giảng. */
function courseDays(starts: string, ends: string): string {
  const from = parseDate(starts);
  const to = parseDate(ends);
  return from && to && to >= from ? String(Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000) + 1) : '';
}

/** Đổi ngày khai giảng, bế giảng hoặc số ngày thì phần còn lại tự tính theo. */
export function changeDuration(form: CourseForm, change: Partial<Pick<CourseForm, 'starts' | 'ends' | 'days'>>): Partial<CourseForm> {
  const next = { starts: form.starts, ends: form.ends, days: form.days, ...change };
  const starts = parseDate(next.starts);
  const days = count(next.days);
  const fromDays = change.days !== undefined || (change.starts !== undefined && !parseDate(next.ends));
  if (fromDays) return starts && days ? { ...next, ends: fullDate(addDays(starts, days - 1)) } : next;
  return { ...next, days: courseDays(next.starts, next.ends) };
}

/** Mã khóa kế tiếp của năm ("26"); trường chưa có mã cơ sở thì để trống. */
export function nextCode(registry: string | null, courses: Pick<Course, 'code'>[], year: string): string {
  if (!/^\d{5}$/.test(registry ?? '')) return '';
  const prefix = `${registry}K${year}`;
  const last = Math.max(0, ...courses.filter(({ code }) => CODE.test(code) && code.startsWith(prefix)).map(({ code }) => Number(code.slice(-4))));
  return last < 9999 ? prefix + String(last + 1).padStart(4, '0') : prefix;
}

/** Năm của mã khóa theo ngày khai giảng; chưa nhập ngày thì lấy năm nay. */
export const codeYear = (starts: string) => (parseDate(starts) ?? today()).slice(2, 4);

/** Form mở đầu: khóa mới được điền sẵn mã kế tiếp nếu trường đã có mã cơ sở. */
export function courseForm(school: Pick<School, 'registry_code'>, courses: Pick<Course, 'code'>[], course?: Course): CourseForm {
  const starts = dateText(course?.starts_on);
  const ends = dateText(course?.ends_on);
  return {
    ...fill(COURSE_DATES, (key) => dateText(course?.[key])),
    ...fill(COURSE_COUNTS, (key) => String(course?.[key] ?? '')),
    code: course?.code ?? nextCode(school.registry_code, courses, codeYear('')),
    name: course?.name ?? '',
    status: course?.status ?? 'upcoming',
    upgrade: course?.is_upgrade ?? false,
    program: course?.program ?? null,
    starts,
    ends,
    days: courseDays(starts, ends),
    classStudents: String(course?.class_theory_students ?? ''),
    remoteStudents: String(course?.remote_theory_students ?? ''),
    reportNo: course?.report_no ?? '',
    reportedOn: dateText(course?.reported_on),
    decisionNo: course?.decision_no ?? '',
    note: course?.note ?? '',
    open: course?.is_open ?? true,
  };
}

function codeError(code: string, starts: string | null, savedCode?: string): string | undefined {
  if (!code) return 'Cần nhập mã khóa.';
  if (code === savedCode) return undefined;
  const year = CODE.exec(code)?.[1];
  if (!year) return 'Mã khóa gồm 5 số mã cơ sở, chữ K, 2 số cuối của năm và 4 số thứ tự, ví dụ 01003K260001.';
  if (starts && starts.slice(2, 4) !== year) return `Hai số sau chữ K phải là năm khai giảng (${starts.slice(2, 4)}).`;
  return undefined;
}

function endError(text: string, starts: string | null, ends: string | null, program?: Program): string | undefined {
  if (!text.trim()) return 'Cần nhập ngày bế giảng.';
  if (!ends) return WRONG_DATE;
  if (!starts) return undefined;
  if (ends <= starts) return 'Ngày bế giảng phải sau ngày khai giảng.';
  if (program && ends > addDays(starts, program.max_days - 1)) return `Khóa ${program.label} không quá ${program.max_days} ngày, chậm nhất ${fullDate(addDays(starts, program.max_days - 1))}.`;
  return undefined;
}

/** Số văn bản và ngày của nó phải đi cùng nhau. */
function paperErrors(no: string, date: string, name: string): [string | undefined, string | undefined] {
  const wrong = date.trim() && !parseDate(date) ? WRONG_DATE : undefined;
  return [date.trim() && !no.trim() ? `Cần nhập số ${name}.` : undefined, wrong ?? (no.trim() && !date.trim() ? `Cần nhập ngày ${name}.` : undefined)];
}

function optionalErrors(form: CourseForm, starts: string | null, ends: string | null): Record<string, string | undefined> {
  const errors: Record<string, string | undefined> = {};
  for (const key of COURSE_DATES) if (form[key].trim() && !parseDate(form[key])) errors[key] = WRONG_DATE;
  for (const key of COURSE_COUNTS) if (form[key].trim() && count(form[key]) === null) errors[key] = WRONG_COUNT;
  for (const key of ['theory_test_on', 'practice_test_on'] as const) {
    const date = parseDate(form[key]);
    if (date && starts && ends && (date < starts || date > ends)) errors[key] = 'Ngày kiểm tra phải nằm trong thời gian khóa.';
  }
  const exam = parseDate(form.exam_expected_on);
  if (exam && ends && exam < ends) errors.exam_expected_on = 'Ngày sát hạch phải từ ngày bế giảng trở đi.';
  for (const [inUse, course] of [['teachers_in_use', 'course_teachers'], ['vehicles_in_use', 'course_vehicles']] as const) {
    const used = count(form[inUse]);
    if (used !== null && used < (count(form[course]) ?? 0)) errors[inUse] = 'Không được ít hơn số của khóa này.';
  }
  return errors;
}

/** Kiểm tra form khóa theo mẫu của Cục Đường bộ. Máy chủ vẫn kiểm tra lại. */
export function validateCourse(form: CourseForm, programs: Program[], savedCode?: string): { body?: CourseInput; errors: Record<string, string> } {
  const program = programs.find((item) => item.value === form.program);
  const code = clean(form.code);
  const starts = parseDate(form.starts);
  const ends = parseDate(form.ends);
  const inClass = count(form.classStudents);
  const remote = count(form.remoteStudents);
  const [reportNo, reportedOn] = paperErrors(form.reportNo, form.reportedOn, 'báo cáo');
  const [decisionNo, decidedOn] = paperErrors(form.decisionNo, form.decided_on, 'quyết định');

  const found: Record<string, string | undefined> = {
    ...optionalErrors(form, starts, ends),
    code: codeError(code, starts, savedCode),
    name: form.name.trim() ? undefined : 'Cần nhập tên khóa.',
    program: form.program ? undefined : 'Cần chọn hạng đào tạo.',
    starts_on: starts ? undefined : WRONG_DATE,
    ends_on: endError(form.ends, starts, ends, program),
    class_theory_students: inClass === null ? 'Cần nhập số học viên, không có thì ghi 0.' : inClass + (remote ?? 1) < 1 ? 'Khóa cần ít nhất 1 học viên.' : undefined,
    remote_theory_students: remote === null ? 'Cần nhập số học viên, không có thì ghi 0.' : undefined,
    report_no: reportNo,
    reported_on: reportedOn,
    decision_no: decisionNo,
    decided_on: decidedOn,
  };
  const errors = Object.fromEntries(Object.entries(found).filter((entry): entry is [string, string] => entry[1] !== undefined));
  if (Object.keys(errors).length > 0 || !form.program || !starts || !ends || inClass === null || remote === null) return { errors };

  return {
    errors,
    body: {
      ...fill(COURSE_DATES, (key) => parseDate(form[key])),
      ...fill(COURSE_COUNTS, (key) => count(form[key])),
      code,
      name: form.name.trim(),
      status: form.status,
      program: form.program,
      starts_on: starts,
      ends_on: ends,
      class_theory_students: inClass,
      remote_theory_students: remote,
      report_no: form.reportNo.trim() || null,
      reported_on: parseDate(form.reportedOn),
      decision_no: form.decisionNo.trim() || null,
      note: form.note.trim() || null,
      is_open: form.open && acceptsStudents(form.status),
    },
  };
}

/** Tổng số học viên và hình thức đào tạo suy ra từ hai ô số lượng. */
export function studentTotal(form: Pick<CourseForm, 'classStudents' | 'remoteStudents'>): { total: number; form: string } {
  const inClass = count(form.classStudents) ?? 0;
  const remote = count(form.remoteStudents) ?? 0;
  return { total: inClass + remote, form: inClass && remote ? 'Tập trung và từ xa / tự học' : remote ? 'Từ xa / tự học' : inClass ? 'Tập trung' : '' };
}

export function courseSummary(course: Course): string {
  const registered = course.class_theory_students === null ? '' : ` • đăng ký ${course.class_theory_students + (course.remote_theory_students ?? 0)} học viên`;
  return `${course.is_upgrade ? 'Nâng hạng' : 'Hạng'} ${course.program_label}${registered} • AMI đã xếp ${course.students}${course.is_open ? '' : ' • không nhận thêm'}`;
}

export function reportStatus(course: Course): string {
  if (course.report_no) return `Báo cáo số ${course.report_no}${course.reported_on ? ` ngày ${fullDate(course.reported_on)}` : ''}`;
  if (course.report_due_on) return `Chưa có số báo cáo, gửi Sở Xây dựng chậm nhất ${fullDate(course.report_due_on)}`;
  return 'Thiếu thông tin báo cáo, bấm Sửa khóa để bổ sung';
}

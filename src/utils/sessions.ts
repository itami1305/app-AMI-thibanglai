import type { SessionStudent, TeacherSession } from '@/api/teacher';
import { number, shortDate, shortWeekday, time } from './format';

/** Học viên còn giữ chỗ hoặc đã có kết quả; bỏ các lượt đã hủy. */
export const activeBookings = (session: TeacherSession) => session.bookings.filter(({ status }) => status !== 'student_cancelled' && status !== 'teacher_cancelled');

/** Lớp lý thuyết, cabin đã bắt đầu và còn người chưa điểm danh. */
export const canCallRoll = (session: TeacherSession) => !session.has_distance && session.state !== 'upcoming' && session.state !== 'cancelled' && session.bookings.some(({ status }) => status === 'confirmed');

/** Gom học viên theo khóa, người chưa có lịch lý thuyết đứng trước. */
export function groupByCourse(students: SessionStudent[]): { course: string; items: SessionStudent[] }[] {
  const groups = new Map<string, SessionStudent[]>();
  for (const student of [...students].sort((a, b) => Number(b.needs_theory) - Number(a.needs_theory))) {
    const course = student.course_code ? `Khóa ${student.course_code}` : `Hạng ${student.license_class}, chưa có khóa`;
    groups.set(course, [...(groups.get(course) ?? []), student]);
  }
  return [...groups].map(([course, items]) => ({ course, items }));
}

/** Tình trạng học lý thuyết của một học viên. */
export function theoryNote({ theory, next_theory_at, needs_theory }: SessionStudent): string {
  const hours = theory ? `Lý thuyết ${number(theory.value)}/${number(theory.required)} giờ` : 'Lý thuyết chưa có định mức';
  if (next_theory_at) return `${hours} • học ${time(next_theory_at)} ${shortWeekday(next_theory_at)} ${shortDate(next_theory_at)}`;
  return needs_theory ? `${hours} • chưa có lịch` : hours;
}

export const sessionStates = { upcoming: 'Sắp tới', in_progress: 'Đang dạy', finished: 'Đã kết thúc', cancelled: 'Đã hủy' } as const;

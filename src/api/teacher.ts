import { api } from '@/services/api';
import type { BookingResult, BookingStatus, ExamEvent, ProgressSummary, TrainingSession, TrainingType } from './types';

export interface TeacherBooking {
  id: number;
  status: BookingStatus;
  status_label: string;
  student: { id: number; name: string; license_class: string | null; course_code: string | null };
  result: BookingResult | null;
  can_record: boolean;
  session: TrainingSession;
  history: BookingResult[];
}

export interface TeacherSession extends TrainingSession {
  bookings: Omit<TeacherBooking, 'session' | 'history'>[];
}

export interface Teacher {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  position: 'instructor' | 'manager';
  position_label: string;
  status: 'pending' | 'approved' | 'rejected';
  status_label: string;
  status_note: string | null;
  school: string;
  license_classes: string[];
  vehicle_plate: string | null;
  vehicle_type: string | null;
  training_ground: string | null;
}

interface Stats {
  month_sessions: number;
  month_hours: number;
  active_students: number;
}

/** Việc cần làm; link là màn trong /teacher. */
export interface TeacherTask {
  key: string;
  title: string;
  detail: string;
  action: string;
  link: string;
  urgent: boolean;
}

/** Học viên của trường mà giáo viên xếp lịch được. */
export interface SessionStudent {
  id: number;
  name: string;
  license_class: string;
  course_code: string | null;
  theory: { value: number; required: number } | null;
  next_theory_at: string | null;
  needs_theory: boolean;
}

export interface Dashboard {
  tasks: TeacherTask[];
  teacher: Teacher;
  stats: Stats & { today_done: number; today_total: number };
  sessions: TeacherSession[];
  pending_bookings: number;
  unread: number;
}

export interface TeacherProfile {
  teacher: Teacher;
  stats: Stats;
  rating: { average: number | null; count: number };
}

export interface MyStudent extends ProgressSummary {
  id: number;
  name: string;
  license_class: string | null;
  course_code: string | null;
}

export interface ReviewSummary {
  average: number | null;
  count: number;
  distribution: { stars: number; count: number }[];
  criteria: { key: string; label: string; average: number | null }[];
  reward: { min_stars: number; amount: number; months: { label: string; current: boolean; good: number; total: number }[] };
  recent: { id: number; stars: number; session_date: string; comment: string | null; rewarded: boolean; reported: boolean }[];
}

export interface Candidate {
  id: number;
  name: string;
  course_code: string | null;
  percent: number;
  issues: string[];
  /** Chưa đủ khối lượng nhưng AMI đang cho xếp, chỉ nhắc. */
  warnings: string[];
}

export interface RegistrationOptions {
  schools: { id: number; name: string; province: string }[];
  license_classes: { code: string; name: string }[];
}

export interface NewSession {
  type: TrainingType;
  content: string | null;
  location: string;
  date: string;
  start: string;
  end: string;
  capacity: number;
  cancel_hours: number;
  student_ids: number[];
}

export interface ResultInput {
  present: boolean;
  hours: number | null;
  km: number | null;
  comment: string | null;
  edit_reason: string | null;
  /** Đã xem cảnh báo số liệu bất thường và vẫn lưu. */
  confirm_abnormal: boolean;
}

export const teacherApi = {
  createSession: (body: NewSession) => api.post<TeacherSession>('/teacher/sessions', body),
  assign: (id: number, studentIds: number[]) => api.post<TeacherSession>(`/teacher/sessions/${id}/students`, { student_ids: studentIds }),
  attendance: (id: number, body: { hours: number; absent: number[]; comment: string | null }) => api.post<TeacherSession>(`/teacher/sessions/${id}/attendance`, body),
  finishSession: (id: number) => api.post<TeacherSession>(`/teacher/sessions/${id}/finish`),
  cancelSession: (id: number, reason: string) => api.post<TeacherSession>(`/teacher/sessions/${id}/cancel`, { reason }),
  confirm: (id: number) => api.post<TeacherBooking>(`/teacher/bookings/${id}/confirm`),
  reject: (id: number, reason: string) => api.post<TeacherBooking>(`/teacher/bookings/${id}/reject`, { reason }),
  record: (id: number, body: ResultInput) => api.post<TeacherBooking>(`/teacher/bookings/${id}/results`, body),
  reportReview: (id: number, reason: string) => api.post<null>(`/teacher/reviews/${id}/report`, { reason }),
  updateProfile: (body: Partial<Teacher>) => api.put<TeacherProfile>('/teacher/profile', body),
  createExam: (body: { name: string; license_class_code: string; date: string; time: string; location: string }) => api.post<ExamEvent>('/teacher/exams', body),
  addCandidate: (examId: number, studentId: number) => api.post<ExamEvent>(`/teacher/exams/${examId}/students`, { student_id: studentId }),
};

import { api } from '@/services/api';
import type { SessionStudent } from './teacher';
import type { ProgressSummary } from './types';

/** Thông tin trường mà giáo viên điều hành được sửa. Tên, loại và giấy phép do AMI đối chiếu. */
export interface SchoolInput {
  phone: string | null;
  email: string | null;
  website: string | null;
  representative: string | null;
  province_code: string | null;
  ward_id: string | null;
  address_detail: string | null;
  yard_area: number | null;
  practice_vehicle_count: number | null;
  simulator_count: number | null;
  theory_teacher_count: number | null;
  practice_teacher_count: number | null;
  has_dat: boolean;
}

export interface School extends SchoolInput {
  id: number;
  name: string;
  type_label: string;
  address: string | null;
  training_license_no: string | null;
  training_license_issuer: string | null;
  training_license_issued_at: string | null;
  training_license_expires_at: string | null;
  /** Mã cơ sở đào tạo do Sở Xây dựng cấp, 5 chữ số đầu của mã khóa. */
  registry_code: string | null;
  license_classes: string[];
  programs: Program[];
  open_courses: number;
  /** Học viên đang học; giáo viên dạy luôn nhận 0. */
  students: number;
  /** Chỉ giáo viên điều hành được sửa; giáo viên dạy chỉ xem. */
  can_manage: boolean;
  pending_teachers: number;
}

/** Hạng đào tạo trường được mở khóa. Giới hạn theo Thông tư 14/2025/TT-BXD, máy chủ trả về. */
export interface Program {
  value: string;
  label: string;
  license_class: string;
  is_upgrade: boolean;
  is_motorcycle: boolean;
  max_days: number;
  theory_hours: number;
  practice_hours: number;
  practice_km: number | null;
}

export type CourseStatus = 'draft' | 'upcoming' | 'studying' | 'finished' | 'cancelled';
/** Ngày không bắt buộc của khóa. */
export type CourseDate =
  | 'decided_on'
  | 'theory_test_on'
  | 'practice_test_on'
  | 'public_starts_on'
  | 'roster_closes_on'
  | 'basic_yard_on'
  | 'dat_starts_on'
  | 'figure_yard_on'
  | 'exam_expected_on';
/** Số giáo viên, xe trong kế hoạch đào tạo (Mẫu số 03). */
export type CourseCount = 'course_teachers' | 'teachers_in_use' | 'course_vehicles' | 'vehicles_in_use';

interface CourseDetails extends Record<CourseDate, string | null>, Record<CourseCount, number | null> {
  status: CourseStatus;
  decision_no: string | null;
  note: string | null;
}

export interface Course extends CourseDetails {
  id: number;
  code: string;
  name: string | null;
  status_label: string;
  license_class: string;
  /** Khóa khai trước khi có mẫu báo cáo thì chưa có. */
  program: string | null;
  program_label: string;
  is_upgrade: boolean;
  starts_on: string;
  ends_on: string | null;
  class_theory_students: number | null;
  remote_theory_students: number | null;
  report_no: string | null;
  reported_on: string | null;
  report_due_on: string | null;
  is_open: boolean;
  students: number;
}

export interface CourseInput extends CourseDetails {
  code: string;
  name: string;
  program: string;
  starts_on: string;
  ends_on: string;
  class_theory_students: number;
  remote_theory_students: number;
  report_no: string | null;
  reported_on: string | null;
  is_open: boolean;
}

export interface SchoolTeacher {
  id: number;
  name: string;
  phone: string;
  position_label: string;
  license_classes: string[];
  status: 'pending' | 'approved' | 'rejected';
  status_label: string;
  status_note: string | null;
  can_review: boolean;
}

/** Học viên AMI ghi danh vào trường, kèm lựa chọn để bổ sung phần còn thiếu. */
export interface SchoolStudent extends SessionStudent, ProgressSummary {
  phone: string;
  enrolled_at: string;
  is_new: boolean;
  missing: string[];
  course_id: number | null;
  program: string | null;
  courses: { id: number; code: string; name: string | null; program: string | null }[];
  programs: { value: string; label: string }[];
}

export interface Place {
  code: string;
  name: string;
}

export const managerApi = {
  updateSchool: (body: SchoolInput) => api.put<School>('/teacher/school', body),
  saveCourse: (id: number | null, body: CourseInput) => (id === null ? api.post<Course>('/teacher/school/courses', body) : api.put<Course>(`/teacher/school/courses/${id}`, body)),
  setupStudent: (id: number, body: { training_course_id: number | null; program: string | null }) => api.put<SchoolStudent>(`/teacher/school/students/${id}`, body),
  review: (id: number, status: 'approved' | 'rejected', reason?: string) => api.put<SchoolTeacher>(`/teacher/school/teachers/${id}/status`, { status, reason }),
};

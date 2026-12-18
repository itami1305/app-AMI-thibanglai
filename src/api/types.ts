export type Role = 'student' | 'teacher';

export interface Account {
  id: number;
  role: Role;
  name: string;
  phone: string;
  teacher_status: 'pending' | 'approved' | 'rejected' | null;
  teacher_position: 'instructor' | 'manager' | null;
  subtitle: string;
}

export interface AppConfig {
  hotline: string | null;
  zalo: string | null;
  maintenance: boolean;
  min_version: string;
  /** Đường dẫn tương đối, đổi trong Admin → Website. */
  login_banner: string;
  site: { email: string; website: string; address: string; hours: string; lead_interests: string[] };
}

export interface Notice {
  id: number;
  title: string;
  body: string;
  link: string | null;
  read: boolean;
  created_at: string;
}

export type TrainingType = 'yard' | 'road' | 'cabin' | 'theory';
export type SessionState = 'upcoming' | 'in_progress' | 'finished' | 'cancelled';
export type BookingStatus = 'pending' | 'confirmed' | 'student_cancelled' | 'teacher_cancelled' | 'completed' | 'absent';

export interface TrainingSession {
  id: number;
  type: TrainingType;
  type_label: string;
  /** Buổi chạy xe, phải ghi km. Lý thuyết và cabin thì không. */
  has_distance: boolean;
  content: string | null;
  location: string;
  starts_at: string;
  ends_at: string;
  hours: number;
  state: SessionState;
  capacity: number;
  cancel_hours: number;
  seats_left?: number;
  teacher?: {
    id: number;
    name: string;
    phone: string;
    vehicle_plate: string | null;
    vehicle_type: string | null;
    rating: { average: number | null; count: number } | null;
  };
}

export interface BookingResult {
  version: number;
  present: boolean;
  hours: number | null;
  km: number | null;
  comment: string | null;
  edit_reason: string | null;
  recorded_at: string;
}

export type VolumeState = 'enough' | 'unchecked' | 'near' | 'short' | 'unset';

/** Một chỉ tiêu đào tạo. Danh sách, tên và đơn vị do máy chủ quyết định theo quy định đang áp dụng. */
export interface ProgressPart {
  key: string;
  label: string;
  value: number;
  /** null: luật không đặt mức tối thiểu, chỉ theo dõi. */
  target: number | null;
  /** Mức phải đạt để xét hoàn thành khóa, có thể thấp hơn target. */
  required: number | null;
  unit: string;
  percent: number | null;
  official: boolean;
  state: VolumeState | null;
  state_label: string;
}

export interface ProgressSummary {
  percent: number;
  state: VolumeState;
  state_label: string;
  parts: ProgressPart[];
}

export type ExamPartResult = 'passed' | 'failed' | null;

export interface ExamEvent {
  id: number;
  name: string;
  starts_at: string;
  location: string;
  school: string;
  license_class: string;
  status: 'pending' | 'approved' | 'finished' | 'cancelled';
  status_label: string;
  students?: { id: number; name: string; course_code: string | null }[];
}

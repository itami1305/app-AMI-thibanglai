import { api } from '@/services/api';
import type { BookingResult, BookingStatus, ExamEvent, ExamPartResult, ProgressSummary, TrainingSession } from './types';

export interface Booking {
  id: number;
  status: BookingStatus;
  status_label: string;
  status_note: string | null;
  can_cancel: boolean;
  cancel_before: string;
  can_review: boolean;
  session: TrainingSession;
  result: BookingResult | null;
  review: { stars: number; criteria: Record<string, number>; comment: string | null } | null;
}

export interface StudentHome {
  name: string;
  license_class: string | null;
  course_code: string | null;
  enrolled: boolean;
  progress: ProgressSummary;
  next_booking: Booking | null;
  debt: number;
  unread: number;
}

export interface StudentProgress extends ProgressSummary {
  /** Câu hỏi đã tự ôn trên app, không phải giờ lý thuyết. */
  questions: { done: number; total: number };
  official_checked_on: string | null;
  milestones: { key: string; label: string; detail: string; state: 'done' | 'current' | 'todo' }[];
  road_log: { booking_id: number; date: string; km: number | null; hours: number | null }[];
}

export interface StudentDocument {
  type: string;
  label: string;
  status: 'missing' | 'pending' | 'approved' | 'rejected';
  status_label: string;
  review_note: string | null;
  submitted_at: string | null;
  expires_at: string | null;
  file: string | null;
}

export interface StudentProfile {
  name: string;
  birth_date: string | null;
  id_number: string | null;
  address: string | null;
  address_detail: string | null;
  phone: string;
  email: string | null;
  enrollment: { license_class: string; school: string; course_code: string | null; status_label: string; course_name: string | null; schedule: { label: string; date: string }[] } | null;
  documents: StudentDocument[];
}

export interface Tuition {
  total: number;
  paid: number;
  debt: number;
  charges: { id: number; name: string; amount: number }[];
  installments: { id: number; name: string; amount: number; remaining: number; due_date: string; paid: boolean; overdue: boolean }[];
  payments: { id: number; amount: number; paid_at: string; method: string; note: string | null }[];
  bank: { name: string; account: string; owner: string; content: string } | null;
}

export interface ExamResult {
  id: number;
  event: ExamEvent;
  parts: { key: string; label: string; result: ExamPartResult }[];
}

export interface Tips {
  videos: { id: number; title: string; youtube_id: string | null }[];
  tips: { id: number; title: string; content: string }[];
}

export interface Question {
  number: number;
  chapter: number;
  text: string;
  options: string[];
  is_critical: boolean;
  image: string | null;
}

export interface Solution {
  correct_index: number;
  tip: string | null;
  explanation: string | null;
}

interface Count {
  total: number;
  answered: number;
  correct: number;
}

export interface TheoryOverview {
  license_class: { code: string; name: string };
  exam: { total: number; minutes: number; pass_score: number };
  all: Count;
  critical: Count;
  wrong: number;
  chapters: ({ number: number; name: string } & Count)[];
}

export interface MockExam {
  id: number;
  license_class: string;
  total: number;
  pass_score: number;
  score: number | null;
  passed: boolean | null;
  critical_failed: boolean | null;
  started_at: string;
  expires_at: string;
  seconds_left: number;
  submitted_at: string | null;
}

export interface ExamPaper {
  exam: MockExam;
  questions: (Question & Partial<Solution> & { choice?: number | null })[];
}

export const studentApi = {
  book: (sessionId: number) => api.post<Booking>('/student/bookings', { session_id: sessionId }),
  cancelBooking: (id: number) => api.post<Booking>(`/student/bookings/${id}/cancel`),
  review: (id: number, body: { stars: number; criteria: Record<string, number>; comment: string | null }) => api.post<Booking>(`/student/bookings/${id}/review`, body),
  updateProfile: (body: { email: string | null; address_detail: string | null }) => api.put<StudentProfile>('/student/profile', body),
  uploadDocument: (form: FormData) => api.post<StudentDocument[]>('/student/documents', form),
  questions: (query: string) => api.get<Question[]>(`/student/theory/questions?${query}`),
  answer: (number: number, choice: number) => api.post<Solution & { is_correct: boolean }>('/student/theory/answers', { number, choice }),
  startExam: () => api.post<ExamPaper>('/student/theory/exams'),
  submitExam: (id: number, answers: Record<number, number>) => api.post<ExamPaper>(`/student/theory/exams/${id}/submit`, { answers }),
};

import { api } from '@/services/api';
import type { ExamPaper, Question, Solution } from './student';

export interface GuestVideo {
  id: number;
  title: string;
  youtube_id: string | null;
  thumbnail: string;
}

export interface GuestHome {
  images: { hero: string; intro: string; intro_background: string };
  intro_videos: GuestVideo[];
  tip_videos: GuestVideo[];
}

export interface CoursePackage {
  code: string;
  name: string;
  description: string | null;
  featured: boolean;
  theme: string | null;
  price: { amount: number };
  benefit_groups: { label?: string | null; items?: string[] }[] | null;
}

export interface Course {
  slug: string;
  code: string;
  name: string;
  title: string;
  kicker: string | null;
  featured: boolean;
  button_label: string;
  features: string[] | null;
  description: string | null;
  price_from: { amount: number } | null;
  packages: CoursePackage[];
}

export interface ExamSchedule {
  id: number;
  date: string;
  province: string | null;
  center: string;
  address: string | null;
  license_classes: string[];
}

export interface School {
  id: number;
  name: string;
  type_label: string;
  address: string;
  phone: string | null;
  license_classes: string[];
}

export interface CriticalGroup {
  chapter: string;
  questions: { number: number; text: string }[];
}

export interface CriticalQuestion {
  number: number;
  text: string;
  options: string[];
  correct_index: number;
  explanation: string | null;
  image: string | null;
  classes: string[];
  position: number;
  total: number;
  previous: number | null;
  next: number | null;
}

export interface LicenseClass {
  code: string;
  name: string;
  description: string | null;
  total: number;
  minutes: number;
  pass_score: number;
  question_total: number;
  critical_total: number;
  chapters: { number: number; name: string; total: number }[];
}

export interface Lead {
  name: string;
  phone: string;
  interest: string | null;
  note: string | null;
  course?: string;
  package?: string;
  exam_school_id?: number;
}

export type GuestPaper = ExamPaper & { ticket: string };

/** API công khai, không cần đăng nhập. */
export const guestApi = {
  questions: (licenseClass: string, query: string) => api.get<Question[]>(`/guest/theory/questions?license_class=${encodeURIComponent(licenseClass)}&${query}`),
  answer: (licenseClass: string, number: number, choice: number) => api.post<Solution & { is_correct: boolean }>('/guest/theory/answers', { license_class: licenseClass, number, choice }),
  startExam: (licenseClass: string) => api.post<GuestPaper>('/guest/theory/exams', { license_class: licenseClass }),
  submitExam: (ticket: string, answers: Record<number, number>) => api.post<ExamPaper>('/guest/theory/exams/submit', { ticket, answers }),
  sendLead: (lead: Lead) => api.post<null>('/guest/leads', lead),
};

import type { NewSession } from '@/api/teacher';
import type { TrainingType } from '@/api/types';
import { isTime, parseDate } from './format';

export interface SessionInput {
  type: TrainingType;
  content: string;
  location: string;
  date: string;
  start: string;
  end: string;
  capacity: string;
  cancel_hours: string;
  student_ids: number[];
}

/** Số chỗ tối đa một ca, máy chủ kiểm tra lại. */
export const maxSeats = (type: TrainingType) => (type === 'theory' ? 100 : 5);

/** Kiểm tra form khai ca. Máy chủ vẫn kiểm tra lại. */
export function validateSession(form: SessionInput): { body?: NewSession; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const date = parseDate(form.date);
  const capacity = Number(form.capacity);
  const cancelHours = Number(form.cancel_hours);

  if (!date) errors.date = 'Ngày cần đúng dạng 17/12/2026.';
  if (!isTime(form.start)) errors.start = 'Giờ cần đúng dạng 08:00.';
  if (!isTime(form.end)) errors.end = 'Giờ cần đúng dạng 10:00.';
  else if (!errors.start && form.end <= form.start) errors.end = 'Giờ kết thúc phải sau giờ bắt đầu.';
  if (!form.location.trim()) errors.location = 'Cần nhập địa điểm.';
  if (!form.capacity || capacity < 1 || capacity > maxSeats(form.type)) errors.capacity = `Từ 1 đến ${maxSeats(form.type)}.`;
  if (form.student_ids.length > maxSeats(form.type)) errors.student_ids = `Ca này tối đa ${maxSeats(form.type)} học viên.`;
  if (!form.cancel_hours || cancelHours < 1 || cancelHours > 48) errors.cancel_hours = 'Từ 1 đến 48.';
  if (!date || Object.keys(errors).length > 0) return { errors };

  return { errors, body: { type: form.type, content: form.content.trim() || null, location: form.location.trim(), date, start: form.start, end: form.end, capacity, cancel_hours: cancelHours, student_ids: form.student_ids } };
}

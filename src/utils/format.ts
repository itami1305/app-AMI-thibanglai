/** Máy chủ trả giờ Việt Nam dạng 2026-12-17T08:00:00+07:00. Đọc thẳng từ chuỗi để không lệch theo múi giờ của máy. */
const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const SHORT_WEEKDAYS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const DAY = 86_400_000;

const utc = (date: string) => new Date(`${date.slice(0, 10)}T00:00:00Z`);

export const isoDate = (date: string) => date.slice(0, 10);
export const time = (iso: string) => iso.slice(11, 16);
export const timeRange = (from: string, to: string) => `${time(from)} - ${time(to)}`;
export const shortDate = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
export const fullDate = (iso: string) => `${shortDate(iso)}/${iso.slice(0, 4)}`;
export const weekday = (iso: string) => WEEKDAYS[utc(iso).getUTCDay()] ?? '';
export const shortWeekday = (iso: string) => SHORT_WEEKDAYS[utc(iso).getUTCDay()] ?? '';
export const dayLabel = (iso: string) => `${weekday(iso)}, ${shortDate(iso)}`;

/** Ngày hôm nay theo giờ Việt Nam, YYYY-MM-DD. */
export const today = (now = Date.now()) => new Date(now + 7 * 3_600_000).toISOString().slice(0, 10);
export const addDays = (date: string, days: number) => new Date(utc(date).getTime() + days * DAY).toISOString().slice(0, 10);

/** Ngày đầu của tháng cách `date` số tháng đã cho. */
export const addMonths = (date: string, months: number) => new Date(Date.UTC(Number(date.slice(0, 4)), Number(date.slice(5, 7)) - 1 + months, 1)).toISOString().slice(0, 10);

/** Các ô của lịch tháng, tuần bắt đầu từ Thứ Hai; ô trống trước ngày 1 là null. */
export function monthDays(date: string): (string | null)[] {
  const first = addMonths(date, 0);
  const count = (utc(addMonths(date, 1)).getTime() - utc(first).getTime()) / DAY;
  const blanks = (utc(first).getUTCDay() + 6) % 7;
  return [...Array.from({ length: blanks }, () => null), ...Array.from({ length: count }, (_, index) => addDays(first, index))];
}

export const number = (value: number) => {
  const [whole = '', fraction] = String(Math.round(value * 10) / 10).split('.');
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (fraction ? `,${fraction}` : '');
};
export const money = (value: number) => `${number(value)}đ`;

/** Chữ cái đầu của tên để vẽ ảnh đại diện. */
export const initial = (name: string) => (name.trim().split(/\s+/).pop() ?? '').charAt(0).toUpperCase();

/** "12,5" hoặc "12.5" thành 12.5; sai định dạng thì null. */
export function parseNumber(text: string): number | null {
  const value = text.trim().replace(',', '.');
  return /^\d+(\.\d+)?$/.test(value) ? Number(value) : null;
}

/** "17/12/2026" thành "2026-12-17"; ngày không có thật thì null. */
export function parseDate(text: string): string | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text.trim());
  if (!match) return null;
  const iso = `${match[3]}-${match[2]}-${match[1]}`;
  const date = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(iso) ? iso : null;
}

export const isTime = (text: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(text);

/** Chèn dấu khi gõ số: maskDigits("1712", [2, 2, 4], "/") = "17/12". */
export function maskDigits(text: string, groups: number[], separator: string): string {
  let digits = text.replace(/\D/g, '');
  const parts: string[] = [];
  for (const size of groups) {
    if (!digits) break;
    parts.push(digits.slice(0, size));
    digits = digits.slice(size);
  }
  return parts.join(separator);
}

export const clock = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

/** So phiên bản a.b.c: âm khi a cũ hơn b. */
export function compareVersions(a: string, b: string): number {
  const left = a.split('.').map(Number);
  const right = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    const difference = (left[i] || 0) - (right[i] || 0);
    if (difference !== 0) return difference;
  }
  return 0;
}

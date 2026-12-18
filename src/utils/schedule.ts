import type { ExamSchedule } from '@/api/guest';

export interface ScheduleFilter {
  licenseClass: string;
  month: string;
  province: string;
}

const distinct = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b, 'vi', { numeric: true }));

/** "2026-12" thành "Tháng 12/2026". */
export const monthLabel = (month: string) => `Tháng ${Number(month.slice(5))}/${month.slice(0, 4)}`;

/** Lọc lịch thi và dựng danh sách lựa chọn từ toàn bộ lịch. */
export function scheduleFilters(all: ExamSchedule[], { licenseClass, month, province }: ScheduleFilter) {
  return {
    items: all.filter((item) => (!licenseClass || item.license_classes.includes(licenseClass)) && (!month || item.date.startsWith(month)) && (!province || item.province === province)),
    classes: distinct(all.flatMap((item) => item.license_classes)),
    months: distinct(all.map((item) => item.date.slice(0, 7))),
    provinces: distinct(all.flatMap((item) => (item.province ? [item.province] : []))),
  };
}

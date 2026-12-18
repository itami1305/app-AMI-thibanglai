import type { Role } from '@/api/types';

interface Tab {
  href: string;
  label: string;
  active: number | null;
  inactive: number | null;
  /** SVG markup dùng khi không có file ảnh (expo-image không scale SVG tốt). */
  activeSvg?: string;
  inactiveSvg?: string;
}

// Trong mẫu, biểu tượng tab đầu vẽ sẵn trạng thái đang chọn, ba tab còn lại vẽ sẵn trạng thái thường; "-b" là trạng thái kia.
export const tabs: Record<Role, Tab[]> = {
  student: [
    { href: '/student', label: 'Trang Chủ', active: require('@assets/images/hv1-n1.webp'), inactive: require('@assets/images/hv1-n1-b.webp') },
    { href: '/student/booking', label: 'Đặt Lịch', active: require('@assets/images/hv1-n2-b.webp'), inactive: require('@assets/images/hv1-n2.webp') },
    { href: '/student/theory', label: 'Ôn Tập', active: require('@assets/images/hv1-n3-b.webp'), inactive: require('@assets/images/hv1-n3.webp') },
    { href: '/student/progress', label: 'Tiến Độ', active: require('@assets/images/hv1-n4-b.webp'), inactive: require('@assets/images/hv1-n4.webp') },
  ],
  teacher: [
    { href: '/teacher', label: 'Lịch Dạy', active: require('@assets/images/gv1-n1.webp'), inactive: require('@assets/images/gv1-n1-b.webp') },
    { href: '/teacher/students', label: 'Học Viên', active: require('@assets/images/gv1-n2-b.webp'), inactive: require('@assets/images/gv1-n2.webp') },
    {
      href: '/teacher/reviews',
      label: 'Đánh Giá',
      active: null,
      inactive: null,
      activeSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#c0272a" stroke-width="1.7" stroke-linejoin="round"><path d="M12 2.8l2.85 5.9 6.45.9-4.7 4.5 1.15 6.45L12 17.45 6.25 20.55l1.15-6.45-4.7-4.5 6.45-.9z"/></svg>',
      inactiveSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#4a5058" stroke-width="1.7" stroke-linejoin="round"><path d="M12 2.8l2.85 5.9 6.45.9-4.7 4.5 1.15 6.45L12 17.45 6.25 20.55l1.15-6.45-4.7-4.5 6.45-.9z"/></svg>',
    },
    {
      href: '/teacher/school',
      label: 'Trường',
      active: null,
      inactive: null,
      activeSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#c0272a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20.5h18M5 20.5V9.8L12 5l7 4.8v10.7M12 5V2.5h3.6v1.8H12M9.8 20.5v-4.7h4.4v4.7M8.2 12h1.6M14.2 12h1.6"/></svg>',
      inactiveSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#4a5058" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20.5h18M5 20.5V9.8L12 5l7 4.8v10.7M12 5V2.5h3.6v1.8H12M9.8 20.5v-4.7h4.4v4.7M8.2 12h1.6M14.2 12h1.6"/></svg>',
    },
  ],
};

import { router, type Href } from 'expo-router';

import type { FaIconName } from '@/components/ui/fa-icon';

/** Năm mục trên thanh đầu, giống header mobile của website. Mục đầu là logo. */
export const headerItems: { href: string; label: string; icon: FaIconName | null }[] = [
  { href: '/guest', label: 'Thương hiệu', icon: null },
  { href: '/guest/courses', label: 'Khóa học', icon: 'graduation-cap' },
  { href: '/guest/schedule', label: 'Lịch thi', icon: 'calendar-days' },
  { href: '/guest/schools', label: 'Trường thi', icon: 'location-dot' },
  { href: '/guest/exam', label: 'Thi thử', icon: 'clipboard-check' },
];

export const menuItems = [
  { href: '/guest', label: 'Trang chủ' },
  { href: '/guest/courses', label: 'Khóa học' },
  { href: '/guest/schedule', label: 'Lịch thi' },
  { href: '/guest/schools', label: 'Trường thi' },
  { href: '/guest/exam', label: 'Thi thử 600 câu' },
  { href: '/guest/critical', label: '60 câu điểm liệt' },
  { href: '/guest/tips', label: 'Mẹo thi' },
  { href: '/guest?section=video', label: 'Video giới thiệu' },
  { href: '/guest/contact', label: 'Liên hệ' },
];

/** Về trang chủ thì gỡ các màn phía trên, các trang khác mở chồng lên để nút Quay lại của máy dùng được. */
export function openGuest(href: string) {
  if (href === '/guest' || href.startsWith('/guest?')) router.dismissTo(href as Href);
  else router.navigate(href as Href);
}

/** Mục đang mở; trang con (chi tiết khóa học, đang thi...) tính theo trang cha. */
export const isActive = (pathname: string, href: string) => (href === '/guest' ? pathname === '/guest' : pathname === href || pathname.startsWith(`${href}/`));

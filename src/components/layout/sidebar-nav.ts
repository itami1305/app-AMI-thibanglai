import type { Role } from '@/api/types';

interface SidebarLink {
  href: string;
  label: string;
}

/** Các mục của sidebar sau đăng nhập. Mục đầu là trang chủ của vai trò. */
export const sidebarLinks: Record<Role, SidebarLink[]> = {
  student: [
    { href: '/student', label: 'Trang chủ' },
    { href: '/student/booking', label: 'Đặt lịch' },
    { href: '/student/theory', label: 'Ôn tập' },
    { href: '/student/progress', label: 'Tiến độ' },
    { href: '/student/exams', label: 'Lịch thi' },
    { href: '/student/tuition', label: 'Học phí' },
    { href: '/student/profile', label: 'Hồ sơ cá nhân' },
    { href: '/student/password', label: 'Đổi mật khẩu' },
  ],
  teacher: [
    { href: '/teacher', label: 'Lịch dạy' },
    { href: '/teacher/students', label: 'Học viên' },
    { href: '/teacher/reviews', label: 'Đánh giá' },
    { href: '/teacher/exams', label: 'Lịch sát hạch' },
    { href: '/teacher/school', label: 'Trường' },
    { href: '/teacher/profile', label: 'Hồ sơ cá nhân' },
    { href: '/teacher/password', label: 'Đổi mật khẩu' },
  ],
};

/** Mục đang mở; trang con tính theo trang cha, riêng trang chủ phải khớp đúng. */
export const isSidebarActive = (pathname: string, href: string, role: Role) => pathname === href || (href !== `/${role}` && pathname.startsWith(`${href}/`));

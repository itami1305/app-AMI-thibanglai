import { createContext, useContext } from 'react';
import { Dimensions } from 'react-native';

import type { Role } from '@/api/types';

/** Bản thiết kế mau-1.html rộng 390; 1rem trong mẫu = rs(10). */
export const CONTENT_WIDTH = Math.min(Dimensions.get('window').width, 480);
export const rs = (size: number) => Math.round(((size * CONTENT_WIDTH) / 390) * 100) / 100;

export const colors = {
  text: '#16181d',
  strong: '#050606',
  muted: '#4b525d',
  faint: '#6a717c',
  line: '#e3e6ec',
  border: '#d3d8e0',
  inputBorder: '#a9afb9',
  track: '#dfe2e8',
  disabled: '#eceff3',
  white: '#ffffff',
  green: '#2a8a4c',
  greenLight: '#e8f5ec',
  red: '#a62023',
  redLight: '#fdecec',
  amber: '#8a5a00',
  amberLight: '#fff4da',
  dark: '#1b1f27',
  link: '#ad3132',
} as const;

export interface RoleTheme {
  role: Role;
  accent: string;
  onAccent: string;
  light: string;
  deep: string;
  background: string;
  headerHeight: number;
  font: 'Inter' | 'Roboto' | 'BeVietnamPro';
}

export const roleThemes: Record<Role, RoleTheme> = {
  student: { role: 'student', accent: '#ffb100', onAccent: '#111111', light: '#fff4da', deep: '#8a5a00', background: '#f2f6fa', headerHeight: 54, font: 'Inter' },
  teacher: { role: 'teacher', accent: '#c72628', onAccent: '#ffffff', light: '#fde7e6', deep: '#a92a2c', background: '#f2f6f9', headerHeight: 62, font: 'Roboto' },
};

/** Phần khách chưa đăng nhập: màu và font của website. */
export const guestTheme: RoleTheme = { role: 'student', accent: '#ad0909', onAccent: '#ffffff', light: '#fff5f3', deep: '#ad0909', background: '#f9fafb', headerHeight: 86, font: 'BeVietnamPro' };
export const redGradient = ['#bf140f', '#ad0909', '#990000'] as const;

export const RoleContext = createContext<RoleTheme>(roleThemes.student);
export const useRoleTheme = () => useContext(RoleContext);

export type Weight = 400 | 500 | 600 | 700;
const suffix: Record<Weight, string> = { 400: '400Regular', 500: '500Medium', 600: '600SemiBold', 700: '700Bold' };
export const fontName = (font: RoleTheme['font'], weight: Weight) => `${font}_${suffix[weight]}`;

export const cardShadow = { boxShadow: '0px 3px 8px rgba(60, 65, 70, 0.13)' } as const;

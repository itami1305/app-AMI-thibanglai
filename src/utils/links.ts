import { Linking } from 'react-native';

import { fileUrl } from '@/config/env';
import { AppError, handleError } from '@/services/errors';

async function open(url: string, action: string) {
  try {
    await Linking.openURL(url);
  } catch (error) {
    handleError(new AppError('open_link_failed', 'Máy này không mở được liên kết.', 400, {}, null, error), { action });
  }
}

export const openMap = (place: string) => open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`, 'mở bản đồ');
export const callPhone = (phone: string) => open(`tel:${phone.replace(/[^\d+]/g, '')}`, 'gọi điện');
export const openPrivacyPolicy = () => open(fileUrl('/chinh-sach-bao-mat'), 'mở chính sách bảo mật');
export const openAccountDeletion = () => open(fileUrl('/xoa-tai-khoan'), 'mở trang xóa tài khoản');
export const openLink = (url: string) => open(url, 'mở liên kết');

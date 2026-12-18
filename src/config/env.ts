import Constants from 'expo-constants';
import { Platform } from 'react-native';

/** Đổi localhost thành IP máy chạy Metro để điện thoại và máy ảo gọi được web Laravel trên máy tính. */
export function resolveApiUrl(configured: string, hostUri: string | undefined, isWeb: boolean): string {
  const url = configured.replace(/\/+$/, '');
  const host = hostUri?.split(':')[0];
  if (isWeb || !host || host === 'localhost') return url;

  return url.replace(/^(https?:\/\/)(localhost|127\.0\.0\.1)(?=[:/]|$)/, `$1${host}`);
}

const configured = process.env.EXPO_PUBLIC_API_URL;
if (!configured) throw new Error('Thiếu EXPO_PUBLIC_API_URL. Sao chép .env.example thành .env rồi chạy lại.');

export const API_URL = resolveApiUrl(configured, Constants.expoConfig?.hostUri, Platform.OS === 'web');
export const APP_VERSION = Constants.expoConfig?.version ?? '0.0.0';
export const PLATFORM = `${Platform.OS} ${Platform.OS === 'web' ? '' : Platform.Version}`.trim();

/** Đường dẫn tệp do API trả về là tương đối, ghép với địa chỉ máy chủ để mở; địa chỉ đầy đủ thì giữ nguyên. */
export const fileUrl = (path: string) => (/^https?:/.test(path) ? path : API_URL + path);

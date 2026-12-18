import * as LocalAuthentication from 'expo-local-authentication';
import { Platform } from 'react-native';

import type { Account, Role } from '@/api/types';
import { PLATFORM } from '@/config/env';
import { api, getApiToken, setApiToken } from './api';
import { AppError, connectErrors, handleError } from './errors';
import { secureStorage, storage } from './storage';
import { createStore, useStore } from './store';

interface Session {
  token: string;
  account: Account;
}

interface AuthState {
  ready: boolean;
  session: Session | null;
  /** Có phiên đã khóa, mở lại được bằng vân tay / Face ID. */
  biometricReady: boolean;
  /** Máy này đã từng đăng nhập: mở app vào màn đăng nhập thay vì trang khách. */
  returning: boolean;
  unread: number;
}

const SESSION_KEY = 'session';
const LOCKED_KEY = 'locked_session';
const BIOMETRIC_KEY = 'biometric_enabled';
const RETURNING_KEY = 'has_logged_in';

const store = createStore<AuthState>({ ready: false, session: null, biometricReady: false, returning: false, unread: 0 });
const patch = (next: Partial<AuthState>) => store.set({ ...store.get(), ...next });

connectErrors({ getToken: getApiToken, onUnauthenticated: () => void endSession() });

export const useAuth = () => useStore(store);
export const setUnread = (unread: number) => {
  if (store.get().unread !== unread) patch({ unread });
};

async function startSession(session: Session) {
  setApiToken(session.token);
  await secureStorage.set(SESSION_KEY, session);
  await storage.set(RETURNING_KEY, true);
  patch({ session, returning: true, unread: 0 });
}

async function endSession() {
  setApiToken(null);
  patch({ session: null, unread: 0 });
  await secureStorage.remove(SESSION_KEY);
}

/** Đọc phiên đã lưu khi mở app, rồi cập nhật hồ sơ ở nền. */
export async function restoreSession() {
  try {
    const session = await secureStorage.get<Session>(SESSION_KEY);
    setApiToken(session?.token ?? null);
    const returning = session !== null || (await storage.get<boolean>(RETURNING_KEY)) === true;
    patch({ session, returning, biometricReady: (await secureStorage.get(LOCKED_KEY)) !== null });
  } catch (error) {
    handleError(error, { action: 'mở phiên đăng nhập', silent: true });
  } finally {
    patch({ ready: true });
  }
  if (store.get().session) await refreshAccount();
}

export async function refreshAccount() {
  const current = store.get().session;
  if (!current) return;
  try {
    const { data } = await api.get<Account>('/me');
    if (store.get().session?.token === current.token) {
      const session = { ...current, account: data };
      await secureStorage.set(SESSION_KEY, session);
      patch({ session });
    }
  } catch (error) {
    handleError(error, { action: 'cập nhật tài khoản', silent: true });
  }
}

export async function login(role: Role, phone: string, password: string) {
  const { data } = await api.post<Session>('/auth/login', { role, phone, password, device: PLATFORM });
  await secureStorage.remove(LOCKED_KEY);
  patch({ biometricReady: false });
  await startSession(data);
}

export async function registerTeacher(body: Record<string, unknown>) {
  const result = await api.post<Session>('/auth/register-teacher', { ...body, device: PLATFORM });
  await startSession(result.data);
  return result;
}

export const isBiometricEnabled = async () => (await secureStorage.get<boolean>(BIOMETRIC_KEY)) === true;

async function authenticate(prompt: string) {
  if (Platform.OS === 'web' || !(await LocalAuthentication.hasHardwareAsync()) || !(await LocalAuthentication.isEnrolledAsync())) {
    throw new AppError('biometric_unavailable', 'Máy này chưa có hoặc chưa cài vân tay / Face ID.', 400);
  }
  const result = await LocalAuthentication.authenticateAsync({ promptMessage: prompt, cancelLabel: 'Hủy' });
  if (!result.success) throw new AppError('biometric_failed', 'Chưa xác thực được. Vui lòng thử lại hoặc dùng mật khẩu.', 400);
}

export async function setBiometric(enabled: boolean) {
  if (enabled) await authenticate('Bật đăng nhập nhanh');
  await secureStorage.set(BIOMETRIC_KEY, enabled);
}

export async function loginWithBiometric() {
  const locked = await secureStorage.get<Session>(LOCKED_KEY);
  if (!locked) throw new AppError('biometric_not_set', 'Đăng nhập bằng mật khẩu trước, rồi bật vân tay / Face ID trong menu.', 400);
  await authenticate('Đăng nhập Drive Master');
  await secureStorage.remove(LOCKED_KEY);
  patch({ biometricReady: false });
  await startSession(locked);
  await refreshAccount();
}

/** Xóa tài khoản trên máy chủ rồi gỡ mọi dấu vết đăng nhập trên máy, để lần mở sau vào trang khách. */
export async function deleteAccount(password: string) {
  const result = await api.delete('/me', { password });
  await Promise.all([secureStorage.remove(LOCKED_KEY), secureStorage.remove(BIOMETRIC_KEY), storage.remove(RETURNING_KEY)]);
  patch({ biometricReady: false, returning: false });
  await endSession();
  return result;
}

/** Đăng xuất. Nếu đã bật sinh trắc học thì chỉ khóa phiên trên máy để mở lại bằng vân tay / Face ID. */
export async function logout() {
  const session = store.get().session;
  if (session && (await isBiometricEnabled())) {
    await secureStorage.set(LOCKED_KEY, session);
    patch({ biometricReady: true });
    await endSession();
    return;
  }
  try {
    await api.post('/auth/logout');
  } catch (error) {
    // Vẫn thoát trên máy dù máy chủ không trả lời; token tự hết hạn.
    handleError(error, { action: 'đăng xuất', silent: true });
  }
  await endSession();
}

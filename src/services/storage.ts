import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

/** Dữ liệu thường, không nhạy cảm. */
export const storage = {
  async get<T>(key: string): Promise<T | null> {
    const raw = await AsyncStorage.getItem(key);
    return raw === null ? null : (JSON.parse(raw) as T);
  },
  set: (key: string, value: unknown) => AsyncStorage.setItem(key, JSON.stringify(value)),
  remove: (key: string) => AsyncStorage.removeItem(key),
};

/**
 * Dữ liệu nhạy cảm (token): Keychain / Keystore trên điện thoại.
 * Bản web chỉ để phát triển, không có kho an toàn nên dùng sessionStorage.
 */
export const secureStorage = {
  async get<T>(key: string): Promise<T | null> {
    const raw = Platform.OS === 'web' ? sessionStorage.getItem(key) : await SecureStore.getItemAsync(key);
    return raw === null ? null : (JSON.parse(raw) as T);
  },
  async set(key: string, value: unknown): Promise<void> {
    const raw = JSON.stringify(value);
    if (Platform.OS === 'web') sessionStorage.setItem(key, raw);
    else await SecureStore.setItemAsync(key, raw);
  },
  async remove(key: string): Promise<void> {
    if (Platform.OS === 'web') sessionStorage.removeItem(key);
    else await SecureStore.deleteItemAsync(key);
  },
};

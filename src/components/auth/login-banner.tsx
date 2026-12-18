import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';

import { useAppConfig } from '@/components/layout/app-gate';
import { fileUrl } from '@/config/env';
import { handleError } from '@/services/errors';
import { storage } from '@/services/storage';

const CACHE_KEY = 'login-banner';
const FALLBACK = require('@assets/images/login-hero.webp');

/** Banner đổi trong Admin → Website. Nhớ ảnh lần trước để mở lại hiện ngay; không tải được thì dùng ảnh có sẵn trong app. */
export function LoginBanner() {
  const latest = useAppConfig()?.login_banner;
  const [cached, setCached] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const path = latest ?? cached;

  useEffect(() => {
    storage.get<string>(CACHE_KEY).then(setCached, (error) => void handleError(error, { action: 'đọc banner đã lưu', silent: true }));
  }, []);
  useEffect(() => {
    if (latest) storage.set(CACHE_KEY, latest).catch((error) => void handleError(error, { action: 'lưu banner đăng nhập', silent: true }));
  }, [latest]);

  return (
    <Image
      source={path && path !== failed ? fileUrl(path) : FALLBACK}
      placeholder={FALLBACK}
      placeholderContentFit="contain"
      style={styles.banner}
      contentFit="contain"
      accessibilityLabel="AMI, Người bạn đồng hành, An tâm cầm lái"
      onError={({ error }) => {
        if (!path || path === failed) return;
        setFailed(path);
        handleError(new Error(error), { action: 'tải banner đăng nhập', silent: true });
      }}
    />
  );
}

const styles = StyleSheet.create({ banner: { width: '100%', aspectRatio: 640 / 357 } });

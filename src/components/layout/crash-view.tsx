import type { ErrorBoundaryProps } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { handleError } from '@/services/errors';
import { rs } from '@/theme';

/** Màn thay thế khi một màn hình bị lỗi lúc vẽ. */
export function CrashView({ error, retry }: ErrorBoundaryProps) {
  useEffect(() => void handleError(error, { action: 'hiển thị màn hình', silent: true }), [error]);
  return (
    <View style={styles.root}>
      <AppText size={18} weight={700} align="center">
        Màn hình gặp lỗi
      </AppText>
      <AppText align="center">Lỗi đã được ghi lại để AMI kiểm tra. Bạn có thể thử mở lại.</AppText>
      <Button title="Thử lại" onPress={() => void retry()} />
    </View>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, justifyContent: 'center', gap: rs(14), padding: rs(24), backgroundColor: '#fff' } });

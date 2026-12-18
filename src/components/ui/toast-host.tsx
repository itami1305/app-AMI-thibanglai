import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useStore } from '@/services/store';
import { hideToast, toastStore } from '@/services/toast';
import { colors, CONTENT_WIDTH, rs } from '@/theme';
import { AppText } from './app-text';

/** Nơi hiện toast. Đặt một lần ở gốc app và một lần trong mỗi bảng trượt (bảng trượt nằm trên mọi lớp). Nổi phía trên nút lưu cố định và thanh tab. */
export function ToastHost() {
  const toast = useStore(toastStore);
  const insets = useSafeAreaInsets();
  if (!toast) return null;
  return (
    <Pressable accessibilityRole="alert" onPress={hideToast} style={[styles.toast, { bottom: insets.bottom + rs(140) }, toast.tone === 'error' && styles.error]}>
      <AppText size={14} color={colors.white} align="center">
        {toast.message}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  toast: { position: 'absolute', alignSelf: 'center', width: CONTENT_WIDTH - rs(40), paddingVertical: rs(12), paddingHorizontal: rs(16), borderRadius: rs(10), backgroundColor: colors.dark },
  error: { borderLeftWidth: rs(5), borderLeftColor: '#ff6b6b' },
});

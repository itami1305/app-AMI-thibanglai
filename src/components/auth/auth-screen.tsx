import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, CONTENT_WIDTH, rs } from '@/theme';
import { LoginBanner } from './login-banner';

/** Khung màn đăng nhập: ảnh AMI hiện trọn chiều ngang, form bên dưới. */
export function AuthScreen({ children }: PropsWithChildren) {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.root}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.content, { paddingTop: insets.top }]}>
        <LoginBanner />
        <View style={[styles.sheet, { paddingBottom: insets.bottom + rs(20) }]}>{children}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  content: { flexGrow: 1, width: CONTENT_WIDTH, alignSelf: 'center' },
  sheet: { flexGrow: 1, justifyContent: 'flex-end', paddingTop: rs(20), paddingHorizontal: rs(24), gap: rs(12) },
});

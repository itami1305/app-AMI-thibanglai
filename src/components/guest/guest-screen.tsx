import { StatusBar } from 'expo-status-bar';
import { useState, type PropsWithChildren, type ReactNode, type Ref } from 'react';
import { KeyboardAvoidingView, Platform, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';

import { colors, CONTENT_WIDTH, rs, useRoleTheme } from '@/theme';
import { GuestBottomNav } from './guest-bottom-nav';
import { GuestHeader } from './guest-header';
import { GuestMenu } from './guest-menu';

interface Props {
  /** Trang chủ tự chia lề từng khối nên không cần lề chung. */
  flush?: boolean;
  background?: string;
  refreshing?: boolean;
  onRefresh?: () => void;
  /** Lớp nổi trên nội dung, ví dụ hai nút tròn ở trang chủ. */
  floating?: ReactNode;
  scrollRef?: Ref<ScrollView>;
}

/** Khung chung của các màn khách: thanh đầu, nội dung cuộn, thanh đỏ dưới, menu trượt. */
export function GuestScreen({ flush, background, refreshing = false, onRefresh, floating, scrollRef, children }: PropsWithChildren<Props>) {
  const theme = useRoleTheme();
  const [menu, setMenu] = useState(false);
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.root, { backgroundColor: background ?? theme.background }]}>
      <StatusBar style="dark" />
      <GuestHeader />
      <View style={styles.body}>
        <ScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          refreshControl={onRefresh ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.accent} colors={[theme.accent]} /> : undefined}
          contentContainerStyle={[styles.content, !flush && styles.padded]}>
          {children}
        </ScrollView>
        {floating}
      </View>
      <GuestBottomNav onMenu={() => setMenu(true)} />
      <GuestMenu visible={menu} onClose={() => setMenu(false)} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  body: { flex: 1 },
  content: { width: CONTENT_WIDTH, alignSelf: 'center', flexGrow: 1 },
  padded: { paddingHorizontal: rs(16), paddingTop: rs(26), paddingBottom: rs(30), gap: rs(16) },
});

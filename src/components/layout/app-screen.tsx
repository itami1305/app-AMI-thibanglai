import type { PropsWithChildren } from 'react';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FooterProvider, useFooterSlot } from '@/components/ui/form-footer';
import type { IconName } from '@/components/ui/icon';
import { CONTENT_WIDTH, rs, useRoleTheme } from '@/theme';
import { BackLink } from './back-link';
import { Header } from './header';
import { Sidebar } from './sidebar';
import { TabBar } from './tab-bar';

interface Props {
  title: string;
  /** Màn con: nhãn và đường dẫn của nút quay lại. */
  back?: { label: string; href: string };
  refreshing?: boolean;
  onRefresh?: () => void;
  tabs?: boolean;
  icon?: IconName;
}

/** Khung chung của mọi màn sau đăng nhập: thanh trên, nội dung cuộn, nút của FormFooter cố định bên dưới, sidebar. */
export function AppScreen({ title, back, refreshing = false, onRefresh, tabs = true, children }: PropsWithChildren<Props>) {
  const theme = useRoleTheme();
  const insets = useSafeAreaInsets();
  const { footer, setFooter } = useFooterSlot();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Khi không có tab bar, cần padding bottom bằng safe area để tránh home indicator che nội dung.
  const bottomPad = tabs ? 0 : insets.bottom;
  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <Header title={title} actions={tabs} onOpenSidebar={() => setSidebarOpen(true)} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.fill}>
        <ScrollView
          style={styles.fill}
          contentContainerStyle={[styles.content, { paddingBottom: rs(22) + bottomPad }]}
          keyboardShouldPersistTaps="handled"
          refreshControl={onRefresh ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.accent} colors={[theme.accent]} /> : undefined}>
          {back ? <BackLink {...back} /> : null}
          <FooterProvider value={setFooter}>{children}</FooterProvider>
        </ScrollView>
        {footer ? <View style={[styles.footer, { paddingBottom: rs(10) + bottomPad }]}>{footer}</View> : null}
      </KeyboardAvoidingView>
      {tabs ? <TabBar /> : null}
      {tabs ? <Sidebar visible={sidebarOpen} onClose={() => setSidebarOpen(false)} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  fill: { flex: 1 },
  content: { width: CONTENT_WIDTH, alignSelf: 'center', gap: rs(14), paddingHorizontal: rs(16), paddingTop: rs(17) },
  footer: { width: CONTENT_WIDTH, alignSelf: 'center', paddingHorizontal: rs(16), paddingTop: rs(10) },
});

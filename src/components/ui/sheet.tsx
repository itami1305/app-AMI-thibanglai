import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, CONTENT_WIDTH, rs } from '@/theme';
import { AppText } from './app-text';
import { Button } from './button';
import { FooterProvider, useFooterSlot } from './form-footer';
import { ToastHost } from './toast-host';

interface Props {
  visible: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  closeLabel?: string;
}

/** Bảng trượt từ cuối màn. Có FormFooter bên trong thì nút lưu và nút đóng cố định dưới đáy bảng. */
export function Sheet({ visible, title, subtitle, onClose, closeLabel = 'ĐÓNG', children }: PropsWithChildren<Props>) {
  const insets = useSafeAreaInsets();
  const { footer, setFooter } = useFooterSlot();
  const closeButton = <Button title={closeLabel} variant="outline" onPress={onClose} />;
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.overlay}>
        <Pressable accessibilityLabel="Đóng bảng" style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.sheet}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            style={styles.scroll}
            contentContainerStyle={[styles.content, footer ? null : { paddingBottom: insets.bottom + rs(20) }]}>
            <AppText accessibilityRole="header" size={18} weight={700}>
              {title}
            </AppText>
            {subtitle ? (
              <AppText size={13.5} color={colors.muted} style={styles.subtitle}>
                {subtitle}
              </AppText>
            ) : null}
            <FooterProvider value={setFooter}>{children}</FooterProvider>
            {footer ? null : closeButton}
          </ScrollView>
          {footer ? (
            <View style={[styles.footer, { paddingBottom: insets.bottom + rs(20) }]}>
              {footer}
              {closeButton}
            </View>
          ) : null}
        </View>
        <ToastHost />
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', backgroundColor: 'rgba(15, 18, 24, 0.5)' },
  sheet: { width: CONTENT_WIDTH, maxHeight: '85%', overflow: 'hidden', borderTopLeftRadius: rs(20), borderTopRightRadius: rs(20), backgroundColor: colors.white },
  scroll: { flexGrow: 0, flexShrink: 1 },
  footer: { gap: rs(13), paddingHorizontal: rs(18), paddingTop: rs(10) },
  content: { gap: rs(13), padding: rs(18) },
  subtitle: { marginTop: rs(-10) },
});

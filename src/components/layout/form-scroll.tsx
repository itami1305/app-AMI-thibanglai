import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { FooterProvider, useFooterSlot } from '@/components/ui/form-footer';
import { CONTENT_WIDTH, rs } from '@/theme';

/** Form cuộn toàn màn, nút của FormFooter cố định bên dưới. */
export function FormScroll({ children }: PropsWithChildren) {
  const { footer, setFooter } = useFooterSlot();
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.fill}>
      <ScrollView style={styles.fill} keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        <FooterProvider value={setFooter}>{children}</FooterProvider>
      </ScrollView>
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 }, content: { width: CONTENT_WIDTH, alignSelf: 'center', gap: rs(14), padding: rs(20) }, footer: { width: CONTENT_WIDTH, alignSelf: 'center', paddingHorizontal: rs(20), paddingVertical: rs(10) } });

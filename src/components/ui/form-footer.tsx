import { createContext, useContext, useLayoutEffect, useState, type PropsWithChildren, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { rs } from '@/theme';
import { FieldError } from './field-error';

const FooterContext = createContext<((node: ReactNode) => void) | null>(null);

/** Cho khung màn hoặc bảng trượt: bọc nội dung bằng FooterProvider, vẽ `footer` ở ngoài phần cuộn. */
export function useFooterSlot() {
  const [footer, setFooter] = useState<ReactNode>(null);
  return { footer, setFooter };
}

export const FooterProvider = FooterContext.Provider;

interface Props {
  /** Lỗi từng ô của form: ô sai có thể nằm ngoài tầm nhìn nên nhắc ngay trên nút lưu. */
  errors?: Record<string, string>;
}

/**
 * Nút lưu / gửi của form, luôn cố định dưới đáy màn dù đặt ở đâu trong form.
 * Nơi không có khung hỗ trợ (trang khách) thì hiện tại chỗ.
 */
export function FormFooter({ errors, children }: PropsWithChildren<Props>) {
  const setFooter = useContext(FooterContext);
  const invalid = errors !== undefined && Object.keys(errors).length > 0;

  useLayoutEffect(() => {
    if (!setFooter) return;
    setFooter(
      <View style={styles.stack}>
        <FieldError message={invalid ? 'Còn ô chưa đúng, xem phần báo đỏ.' : undefined} />
        {children}
      </View>,
    );
    return () => setFooter(null);
  }, [setFooter, invalid, children]);

  return setFooter ? null : children;
}

const styles = StyleSheet.create({ stack: { gap: rs(10) } });

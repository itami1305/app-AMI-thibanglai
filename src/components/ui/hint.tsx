import { colors } from '@/theme';
import { AppText } from './app-text';

/** Dòng chú thích nhỏ dưới ô nhập. */
export const Hint = ({ children }: { children: string }) => (
  <AppText size={13} color={colors.muted}>
    {children}
  </AppText>
);

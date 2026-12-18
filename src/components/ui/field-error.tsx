import { colors } from '@/theme';
import { AppText } from './app-text';

export const FieldError = ({ message }: { message?: string }) =>
  message ? (
    <AppText size={13.5} weight={600} color={colors.red} accessibilityLiveRegion="polite">
      {message}
    </AppText>
  ) : null;

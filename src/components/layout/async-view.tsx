import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { ApiState } from '@/hooks/use-api';
import { colors, rs, useRoleTheme } from '@/theme';

interface Props<T> {
  state: ApiState<T>;
  /** Trả về câu thông báo khi dữ liệu rỗng. */
  empty?: (data: T) => string | null | false;
  children: (data: T) => ReactNode;
}

/** Bốn trạng thái của một màn tải dữ liệu: đang tải, lỗi, rỗng, có dữ liệu. */
export function AsyncView<T>({ state, empty, children }: Props<T>) {
  const { accent } = useRoleTheme();
  const { data, error, loading, reload } = state;

  if (data === undefined) {
    return loading || !error ? (
      <View style={styles.center} accessibilityLabel="Đang tải">
        <ActivityIndicator size="large" color={accent} />
      </View>
    ) : (
      <Card style={styles.message}>
        <AppText weight={600} align="center">
          {error.message}
        </AppText>
        {error.requestId && !error.expected ? (
          <AppText size={12} color={colors.muted} align="center" selectable>
            Mã tra cứu: {error.requestId}
          </AppText>
        ) : null}
        <Button title="Thử lại" onPress={reload} />
      </Card>
    );
  }

  const message = empty?.(data);
  return (
    <>
      {error ? (
        <AppText size={13} color={colors.red} accessibilityLiveRegion="polite">
          Đang hiện dữ liệu cũ. {error.message}
        </AppText>
      ) : null}
      {message ? <EmptyCard message={message} /> : children(data)}
    </>
  );
}

export function EmptyCard({ message }: { message: string }) {
  return (
    <Card>
      <AppText color={colors.muted} align="center">
        {message}
      </AppText>
    </Card>
  );
}

const styles = StyleSheet.create({
  center: { paddingVertical: rs(60), alignItems: 'center' },
  message: { gap: rs(12) },
});

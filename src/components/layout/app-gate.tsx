import { useEffect, useState, type PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import type { AppConfig } from '@/api/types';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { APP_VERSION } from '@/config/env';
import { api } from '@/services/api';
import { handleError } from '@/services/errors';
import { createStore, useStore } from '@/services/store';
import { colors, CONTENT_WIDTH, rs } from '@/theme';
import { compareVersions } from '@/utils/format';

const configStore = createStore<AppConfig | null>(null);
export const useAppConfig = () => useStore(configStore);

const load = () =>
  api.get<AppConfig>('/config').then(
    ({ data }) => configStore.set(data),
    (error) => void handleError(error, { action: 'tải cấu hình app', silent: true }),
  );

/** Chặn app khi admin bật bảo trì hoặc phiên bản quá cũ. Không tải được cấu hình thì vẫn cho dùng. */
export function AppGate({ children }: PropsWithChildren) {
  const config = useAppConfig();
  const [checking, setChecking] = useState(false);

  useEffect(() => void load(), []);

  const message = config?.maintenance
    ? 'Ứng dụng đang bảo trì. Vui lòng quay lại sau.'
    : config && compareVersions(APP_VERSION, config.min_version) < 0
      ? `Phiên bản ${APP_VERSION} không còn dùng được. Vui lòng cập nhật ứng dụng.`
      : null;

  if (!message) return children;
  return (
    <View style={styles.root}>
      <AppText size={18} weight={700} align="center">
        Drive Master
      </AppText>
      <AppText align="center">{message}</AppText>
      {config?.hotline ? <AppText align="center">Hotline: {config.hotline}</AppText> : null}
      <Button
        title="Kiểm tra lại"
        busy={checking}
        onPress={async () => {
          setChecking(true);
          await load();
          setChecking(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, width: CONTENT_WIDTH, alignSelf: 'center', justifyContent: 'center', gap: rs(14), padding: rs(24), backgroundColor: colors.white } });

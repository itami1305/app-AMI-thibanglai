import { router, type Href } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { Notice } from '@/api/types';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { DetailRow, Rows } from '@/components/ui/rows';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { api } from '@/services/api';
import { setUnread } from '@/services/auth';
import { rs, useRoleTheme } from '@/theme';
import { shortDate, time } from '@/utils/format';
import { AppScreen } from './app-screen';
import { AsyncView } from './async-view';

/** Màn thông báo dùng chung cho hai vai trò. */
export function NotificationsScreen({ homeLabel }: { homeLabel: string }) {
  const theme = useRoleTheme();
  const state = useApi<Notice[]>('/notifications', 'tải thông báo');
  const read = useAction('đánh dấu đã đọc', (id?: number) => api.post('/notifications/read', { id }));
  const unread = state.data?.filter((item) => !item.read).length;

  useEffect(() => {
    if (unread !== undefined) setUnread(unread);
  }, [unread]);

  const open = async (item: Notice) => {
    if (!item.read) await read.run(item.id);
    if (item.link) router.navigate(`/${theme.role}/${item.link}` as Href);
    else await state.reload();
  };

  return (
    <AppScreen title="THÔNG BÁO" back={{ label: homeLabel, href: `/${theme.role}` }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state} empty={(items) => items.length === 0 && 'Chưa có thông báo nào.'}>
        {(items) => (
          <>
            <Section title="Thông báo">
              <Rows>
                {items.map((item) => (
                  <Pressable key={item.id} accessibilityRole="button" onPress={() => open(item)}>
                    <DetailRow title={item.title} detail={item.body}>
                      <View style={styles.side}>
                        <AppText size={12}>{`${time(item.created_at)} ${shortDate(item.created_at)}`}</AppText>
                        {item.read ? null : <View accessibilityLabel="Chưa đọc" style={[styles.dot, { backgroundColor: theme.accent }]} />}
                      </View>
                    </DetailRow>
                  </Pressable>
                ))}
              </Rows>
            </Section>
            {unread ? (
              <Button
                title="Đánh dấu đã đọc tất cả"
                variant="outline"
                busy={read.busy}
                onPress={async () => {
                  await read.run();
                  await state.reload();
                }}
              />
            ) : null}
          </>
        )}
      </AsyncView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  side: { alignItems: 'flex-end', gap: rs(6) },
  dot: { width: rs(9), height: rs(9), borderRadius: rs(5) },
});

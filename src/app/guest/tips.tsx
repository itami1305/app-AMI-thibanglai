import { StyleSheet, View } from 'react-native';

import type { GuestHome } from '@/api/guest';
import type { Tips } from '@/api/student';
import { GuestScreen } from '@/components/guest/guest-screen';
import { BlockTitle, PageTitle } from '@/components/guest/page-title';
import { VideoPlayer } from '@/components/guest/video-player';
import { AsyncView } from '@/components/layout/async-view';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { useApi } from '@/hooks/use-api';
import { colors, rs, useRoleTheme } from '@/theme';

export default function GuestTipsScreen() {
  const { accent } = useRoleTheme();
  const state = useApi<Tips>('/guest/tips', 'tải mẹo thi');
  const videos = useApi<GuestHome>('/guest/home', 'tải video mẹo thi').data?.tip_videos ?? [];
  return (
    <GuestScreen background={colors.white} refreshing={state.refreshing} onRefresh={state.refresh}>
      <PageTitle align="center" kicker="Bí kíp độc quyền AMI" title="Tổng Hợp Mẹo Thi Lý Thuyết & Sa Hình" text="Ghi nhớ nhanh 600 câu hỏi lý thuyết và 11 bài thi thực hành sa hình." />
      <AsyncView state={state} empty={(data) => data.tips.length === 0 && 'Mẹo thi đang được cập nhật.'}>
        {({ tips }) =>
          tips.map((tip, index) => (
            <Card key={tip.id} style={styles.card}>
              <View style={styles.head}>
                <View style={[styles.number, { backgroundColor: accent }]}>
                  <AppText weight={700} color={colors.white}>
                    {String(index + 1).padStart(2, '0')}
                  </AppText>
                </View>
                <AppText size={17} weight={700} style={styles.fill}>
                  {tip.title}
                </AppText>
              </View>
              <AppText size={14} color="#374151" style={styles.text}>
                {tip.content}
              </AppText>
            </Card>
          ))
        }
      </AsyncView>
      {videos.length > 0 ? (
        <View style={styles.videos}>
          <BlockTitle title="Video mẹo thi" />
          <VideoPlayer videos={videos} />
        </View>
      ) : null}
    </GuestScreen>
  );
}

const styles = StyleSheet.create({
  card: { gap: rs(14), padding: rs(20) },
  head: { flexDirection: 'row', alignItems: 'center', gap: rs(12) },
  number: { width: rs(40), height: rs(40), borderRadius: rs(8), alignItems: 'center', justifyContent: 'center' },
  fill: { flex: 1 },
  text: { lineHeight: rs(23) },
  videos: { marginTop: rs(12) },
});

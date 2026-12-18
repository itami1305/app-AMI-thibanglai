import type { Tips } from '@/api/student';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { VideoRow } from '@/components/student/video-row';
import { AppText } from '@/components/ui/app-text';
import { Section } from '@/components/ui/card';
import { Rows } from '@/components/ui/rows';
import { useApi } from '@/hooks/use-api';

export default function TipsScreen() {
  const state = useApi<Tips>('/student/tips', 'tải mẹo sa hình');
  return (
    <AppScreen title="VIDEO MẸO SA HÌNH" back={{ label: 'Trang chủ', href: '/student' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state} empty={({ videos, tips }) => videos.length + tips.length === 0 && 'AMI chưa đăng video hay mẹo nào.'}>
        {({ videos, tips }) => (
          <>
            {videos.length > 0 ? (
              <Section title="Video">
                <Rows>
                  {videos.map((video) => (
                    <VideoRow key={video.id} {...video} />
                  ))}
                </Rows>
              </Section>
            ) : null}
            {tips.map((tip) => (
              <Section key={tip.id} title={tip.title}>
                <AppText>{tip.content}</AppText>
              </Section>
            ))}
          </>
        )}
      </AsyncView>
    </AppScreen>
  );
}

import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, type ScrollView } from 'react-native';

import type { GuestHome } from '@/api/guest';
import { GuestScreen } from '@/components/guest/guest-screen';
import { HomeFloating } from '@/components/guest/home-floating';
import { HomeIntro } from '@/components/guest/home-intro';
import { HomeSchools } from '@/components/guest/home-schools';
import { HomeCourses, HomeExperience, HomeReasons } from '@/components/guest/home-sections';
import { CONTACT, LeadSheet } from '@/components/guest/lead-sheet';
import { BlockTitle } from '@/components/guest/page-title';
import { VideoPlayer } from '@/components/guest/video-player';
import { AsyncView } from '@/components/layout/async-view';
import { useApi } from '@/hooks/use-api';
import { rs } from '@/theme';

export default function GuestHomeScreen() {
  const { section } = useLocalSearchParams<{ section?: string }>();
  const state = useApi<GuestHome>('/guest/home', 'tải trang chủ');
  const [contact, setContact] = useState(false);
  const scroll = useRef<ScrollView>(null);
  const [videoTop, setVideoTop] = useState<number | null>(null);

  useEffect(() => {
    if (section !== 'video' || videoTop === null) return;
    scroll.current?.scrollTo({ y: videoTop, animated: true });
    // Xóa tham số để lần bấm Video sau vẫn cuộn được.
    router.setParams({ section: '' });
  }, [section, videoTop]);

  return (
    <GuestScreen flush background="#eeeeee" scrollRef={scroll} refreshing={state.refreshing} onRefresh={state.refresh} floating={<HomeFloating onContact={() => setContact(true)} />}>
      <AsyncView state={state}>
        {(home) => (
          <>
            <HomeIntro images={home.images} />
            <View style={styles.sections} onLayout={({ nativeEvent }) => setVideoTop(nativeEvent.layout.y)}>
              {home.intro_videos.length > 0 ? (
                <View>
                  <BlockTitle title="Video giới thiệu" />
                  <VideoPlayer videos={home.intro_videos} />
                </View>
              ) : null}
              {home.tip_videos.length > 0 ? (
                <View>
                  <BlockTitle title="Video mẹo thi" />
                  <VideoPlayer videos={home.tip_videos} />
                </View>
              ) : null}
              <HomeCourses />
              <HomeSchools onContact={() => setContact(true)} />
              <HomeReasons />
              <HomeExperience />
            </View>
          </>
        )}
      </AsyncView>
      <LeadSheet target={contact ? CONTACT : null} onClose={() => setContact(false)} />
    </GuestScreen>
  );
}

const styles = StyleSheet.create({ sections: { paddingHorizontal: rs(12), paddingTop: rs(28), paddingBottom: rs(40), gap: rs(34) } });

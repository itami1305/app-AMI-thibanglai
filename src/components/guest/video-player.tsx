import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import type { GuestVideo } from '@/api/guest';
import { AppText } from '@/components/ui/app-text';
import { FaIcon } from '@/components/ui/fa-icon';
import { fileUrl } from '@/config/env';
import { cardShadow, colors, rs, useRoleTheme } from '@/theme';
import { openLink } from '@/utils/links';

/** Khung video như website: ảnh lớn, danh sách chọn ở dưới. Bấm phát thì mở YouTube. */
export function VideoPlayer({ videos }: { videos: GuestVideo[] }) {
  const { accent } = useRoleTheme();
  const [index, setIndex] = useState(0);
  const current = videos[index] ?? videos[0];
  if (!current) return null;
  const move = (step: number) => setIndex((index + step + videos.length) % videos.length);
  const id = current.youtube_id;

  return (
    <View style={styles.box}>
      <View style={styles.player}>
        <View style={styles.stage}>
          <Image source={fileUrl(current.thumbnail)} style={StyleSheet.absoluteFill} contentFit="cover" />
          {id ? (
            <Pressable accessibilityRole="button" accessibilityLabel={`Phát video ${current.title}`} onPress={() => openLink(`https://www.youtube.com/watch?v=${id}`)} style={styles.cover}>
              <View style={[styles.play, { backgroundColor: accent }]}>
                <FaIcon name="play" size={28} color={colors.white} />
              </View>
            </Pressable>
          ) : (
            <View style={[styles.cover, styles.soon]}>
              <AppText size={19} weight={700} color={colors.white}>
                SẮP RA MẮT
              </AppText>
            </View>
          )}
          {videos.length > 1 ? (
            <>
              <Pressable accessibilityRole="button" accessibilityLabel="Video trước" hitSlop={rs(6)} onPress={() => move(-1)} style={[styles.nav, styles.previous]}>
                <FaIcon name="arrow-left" size={16} color={accent} />
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel="Video sau" hitSlop={rs(6)} onPress={() => move(1)} style={[styles.nav, styles.next]}>
                <FaIcon name="arrow-right" size={16} color={accent} />
              </Pressable>
            </>
          ) : null}
        </View>
        <View style={styles.meta}>
          <AppText size={16} weight={700} color="#222222" style={styles.title}>
            {current.title}
          </AppText>
          <AppText size={13} weight={700} color="#777777">{`${index + 1}/${videos.length}`}</AppText>
        </View>
      </View>
      {videos.length > 1 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
          {videos.map((video, position) => (
            <Pressable key={video.id} accessibilityRole="button" accessibilityState={{ selected: position === index }} accessibilityLabel={`Chọn video ${video.title}`} onPress={() => setIndex(position)} style={[styles.thumb, position === index && { borderColor: accent }]}>
              <Image source={fileUrl(video.thumbnail)} style={styles.thumbImage} contentFit="cover" />
              <AppText size={12.5} weight={700} numberOfLines={2} color={position === index ? accent : '#333333'} style={styles.thumbTitle}>
                {video.title}
              </AppText>
            </Pressable>
          ))}
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: rs(14) },
  player: { backgroundColor: colors.white, borderRadius: rs(14), overflow: 'hidden', ...cardShadow },
  stage: { aspectRatio: 16 / 9, backgroundColor: '#111111' },
  cover: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  soon: { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  play: { width: rs(72), height: rs(72), borderRadius: rs(36), paddingLeft: rs(5), alignItems: 'center', justifyContent: 'center' },
  nav: { position: 'absolute', top: '50%', marginTop: rs(-20), width: rs(40), height: rs(40), borderRadius: rs(20), backgroundColor: 'rgba(255, 255, 255, 0.9)', alignItems: 'center', justifyContent: 'center' },
  previous: { left: rs(10) },
  next: { right: rs(10) },
  meta: { flexDirection: 'row', alignItems: 'center', gap: rs(12), paddingHorizontal: rs(16), paddingVertical: rs(12) },
  title: { flex: 1 },
  list: { gap: rs(12), padding: rs(2) },
  thumb: { width: rs(160), backgroundColor: colors.white, borderRadius: rs(10), borderWidth: 2, borderColor: 'transparent', overflow: 'hidden' },
  thumbImage: { width: '100%', aspectRatio: 16 / 9 },
  thumbTitle: { paddingHorizontal: rs(10), paddingVertical: rs(8) },
});

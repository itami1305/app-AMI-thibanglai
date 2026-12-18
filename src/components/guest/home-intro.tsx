import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import type { GuestHome } from '@/api/guest';
import { AppText } from '@/components/ui/app-text';
import { fileUrl } from '@/config/env';
import { colors, rs } from '@/theme';
import { GuestButton } from './guest-button';
import { openGuest } from './guest-nav';

const STATS = [
  ['180.000+', 'Học viên đã tốt nghiệp'],
  ['68%', 'Thi đậu ngay lần đầu'],
  ['63', 'Sân tập liên kết'],
] as const;

/** Phần đầu trang chủ: ảnh lớn, đoạn giới thiệu, ba số liệu. */
export function HomeIntro({ images }: { images: GuestHome['images'] }) {
  return (
    <>
      <Image source={fileUrl(images.hero)} style={styles.hero} contentFit="cover" accessibilityLabel="AMI, Như vậy mới là bạn" />
      <View style={styles.band}>
        <Image source={fileUrl(images.intro_background)} style={[StyleSheet.absoluteFill, styles.faded]} contentFit="cover" contentPosition="top" />
        <View style={styles.row}>
          <View style={styles.copy}>
            <AppText size={14.5} weight={500} color="#222222" style={styles.text}>
              Ami trong tiếng Pháp có nghĩa là “người bạn”. Slogan “Như vậy mới là bạn” là cam kết AMI Đi Thi Bằng Lái đồng hành cùng học viên từ buổi học đầu tiên đến ngày nhận bằng, trên nền tảng Chân Thành và Uy Tín.
            </AppText>
            <GuestButton title="Khám phá thêm" variant="dark" onPress={() => openGuest('/guest/courses')} style={styles.more} />
          </View>
          <Image source={fileUrl(images.intro)} style={styles.image} contentFit="contain" />
        </View>
      </View>
      <View style={styles.stats}>
        {STATS.map(([value, label]) => (
          <View key={label} style={styles.stat}>
            <AppText size={25} weight={700} color="#ab0000" numberOfLines={1} adjustsFontSizeToFit style={styles.value}>
              {value}
            </AppText>
            <AppText size={14} weight={700} color="#374151" style={styles.label}>
              {label}
            </AppText>
          </View>
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', aspectRatio: 3297 / 1216, backgroundColor: '#ad0909' },
  band: { overflow: 'hidden', paddingHorizontal: rs(12), paddingVertical: rs(20) },
  faded: { opacity: 0.1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: rs(10) },
  copy: { flex: 1, gap: rs(16) },
  text: { lineHeight: rs(22.5) },
  more: { alignSelf: 'flex-start' },
  image: { width: '40%', alignSelf: 'stretch', minHeight: rs(150) },
  stats: { paddingHorizontal: rs(12), paddingTop: rs(4), gap: rs(12) },
  stat: { flexDirection: 'row', alignItems: 'center', gap: rs(14), backgroundColor: colors.white, borderRadius: rs(12), paddingHorizontal: rs(16), paddingVertical: rs(12) },
  value: { width: rs(136), lineHeight: rs(32) },
  label: { flex: 1 },
});

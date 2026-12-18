import { Image } from 'expo-image';
import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { rs } from '@/theme';

const tiles: { href: Href; title: string; label: string; image: number; action?: string }[] = [
  { href: '/student/booking', title: 'Đặt Lịch Tập Xe', label: 'Đặt Lịch Tập Xe', action: 'Đặt ngay', image: require('@assets/images/o-dat-lich.webp') },
  { href: '/student/theory', title: 'Ôn 600 Câu\nLý Thuyết', label: 'Ôn 600 Câu Lý Thuyết', image: require('@assets/images/o-ly-thuyet.webp') },
  { href: '/student/tips', title: 'Video Mẹo\nSa Hình', label: 'Video Mẹo Sa Hình', image: require('@assets/images/o-meo-sa-hinh.webp') },
  { href: '/student/progress', title: 'Nhật Ký\nThực Hành DAT', label: 'Nhật Ký Thực Hành DAT', image: require('@assets/images/o-dat.webp') },
];

/** Bốn ô lối tắt của trang chủ học viên, nền là ảnh trong mẫu. */
export function HomeTiles() {
  return (
    <View style={styles.grid}>
      {tiles.map((tile) => (
        <Pressable key={tile.label} accessibilityRole="button" accessibilityLabel={tile.label} onPress={() => router.navigate(tile.href)} style={({ pressed }) => [styles.tile, pressed && styles.pressed]}>
          <Image source={tile.image} style={styles.image} contentFit="fill" />
          <View style={styles.text}>
            <AppText size={15.8} weight={700} color="#0b0600" align="center" style={styles.title}>
              {tile.title}
            </AppText>
            {tile.action ? (
              <AppText size={14.5} weight={600} color="#bf2c1f" align="center" style={styles.title}>
                {tile.action}
              </AppText>
            ) : null}
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: rs(12) },
  tile: { width: rs(173), height: rs(121) },
  pressed: { opacity: 0.8 },
  image: { position: 'absolute', left: rs(-4.8), top: rs(-4), width: rs(182.5), height: rs(130) },
  text: { position: 'absolute', left: 0, right: 0, top: rs(65), height: rs(48), justifyContent: 'center' },
  title: { lineHeight: rs(20.5) },
});

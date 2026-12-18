import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { showToast } from '@/services/toast';
import { colors, rs } from '@/theme';

const tiles = [
  { label: 'Ca Dạy Hôm Nay', image: require('@assets/images/gv1-so.webp'), onPress: () => router.navigate('/teacher/sessions') },
  { label: 'Danh Sách Học Viên', image: require('@assets/images/gv1-ds.webp'), onPress: () => router.navigate('/teacher/students') },
  { label: 'Giờ chạy DAT', image: require('@assets/images/gv1-dat.webp'), onPress: () => router.navigate('/teacher/students') },
  { label: 'Báo cáo xe', image: require('@assets/images/gv1-bc.webp'), onPress: () => showToast('Báo cáo xe chưa được hỗ trợ.') },
];

export function TeacherTiles() {
  return (
    <View style={styles.grid}>
      {tiles.map(({ label, image, onPress }) => (
        <Pressable key={label} accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.tile, pressed && styles.pressed]}>
          <View style={styles.icon}>
            <Image source={image} style={styles.image} contentFit="contain" />
          </View>
          <AppText size={14.4} weight={700} style={styles.label}>
            {label}
          </AppText>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: rs(11) },
  tile: { width: rs(173), minHeight: rs(61), flexDirection: 'row', alignItems: 'center', gap: rs(8), borderRadius: rs(9), borderWidth: 1, borderColor: '#d5d9e2', backgroundColor: colors.white, paddingHorizontal: rs(13) },
  pressed: { opacity: 0.8 },
  icon: { width: rs(32), height: rs(32), borderRadius: rs(7), backgroundColor: '#fbe4e4', alignItems: 'center', justifyContent: 'center' },
  image: { width: rs(25.6), height: rs(25.6) },
  label: { flex: 1, lineHeight: rs(18.5) },
});

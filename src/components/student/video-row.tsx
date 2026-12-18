import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { DetailRow } from '@/components/ui/rows';
import { Icon } from '@/components/ui/icon';
import { rs, useRoleTheme } from '@/theme';
import { openLink } from '@/utils/links';

export function VideoRow({ title, youtube_id }: { title: string; youtube_id: string | null }) {
  const { light, deep } = useRoleTheme();
  if (!youtube_id) return <DetailRow title={title} detail="Sắp có" />;
  return (
    <Pressable accessibilityRole="link" onPress={() => openLink(`https://www.youtube.com/watch?v=${youtube_id}`)}>
      <View style={styles.row}>
        <View style={[styles.icon, { backgroundColor: light }]}>
          <Icon name="phim" color={deep} />
        </View>
        <AppText weight={600} style={styles.title}>
          {title}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', gap: rs(11) }, icon: { width: rs(44), height: rs(44), borderRadius: rs(9), alignItems: 'center', justifyContent: 'center' }, title: { flex: 1 } });

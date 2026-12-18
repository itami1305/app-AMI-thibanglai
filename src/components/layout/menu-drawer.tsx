import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Drawer } from '@/components/ui/drawer';
import { FaIcon } from '@/components/ui/fa-icon';
import { colors, CONTENT_WIDTH, rs, useRoleTheme } from '@/theme';

export interface MenuDrawerItem {
  href: string;
  label: string;
  active: boolean;
}

interface Props {
  visible: boolean;
  onClose: () => void;
  items: MenuDrawerItem[];
  onSelect: (href: string) => void;
  /** Khối nằm giữa logo và danh sách mục. */
  intro?: ReactNode;
  /** Các nút dưới danh sách mục. */
  actions?: ReactNode;
}

/** Menu trượt kiểu website, dùng chung cho khách, học viên và giáo viên: logo, danh sách mục, các nút. Màu nhấn theo vai trò. */
export function MenuDrawer({ visible, onClose, items, onSelect, intro, actions }: Props) {
  const insets = useSafeAreaInsets();
  const { accent, deep, light } = useRoleTheme();
  return (
    <Drawer visible={visible} onClose={onClose} width={Math.min(rs(300), CONTENT_WIDTH * 0.82)} style={styles.panel}>
      <View style={[styles.head, { paddingTop: insets.top + rs(10) }]}>
        <Image source={require('@assets/images/logo-ami.webp')} style={styles.logo} contentFit="contain" contentPosition="left" accessibilityLabel="AMI" />
        <Pressable accessibilityRole="button" accessibilityLabel="Đóng menu" onPress={onClose} style={styles.close}>
          <FaIcon name="xmark" size={22} color="#333333" />
        </Pressable>
      </View>
      <ScrollView style={styles.fill} contentContainerStyle={{ paddingBottom: insets.bottom + rs(16) }}>
        {intro}
        {items.map(({ href, label, active }) => (
          <Pressable key={href} accessibilityRole="menuitem" accessibilityState={{ selected: active }} onPress={() => onSelect(href)} style={[styles.item, active && { backgroundColor: light, borderLeftColor: accent }]}>
            <AppText size={15} weight={700} color={active ? deep : '#222222'}>
              {label}
            </AppText>
          </Pressable>
        ))}
        {actions ? <View style={styles.actions}>{actions}</View> : null}
      </ScrollView>
    </Drawer>
  );
}

const styles = StyleSheet.create({
  panel: { backgroundColor: colors.white },
  fill: { flex: 1 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: rs(14), paddingBottom: rs(10), borderBottomWidth: 1, borderBottomColor: '#eeeeee' },
  logo: { width: rs(120), height: rs(44) },
  close: { width: rs(44), height: rs(44), alignItems: 'center', justifyContent: 'center' },
  item: { minHeight: rs(48), justifyContent: 'center', paddingHorizontal: rs(18), borderBottomWidth: 1, borderBottomColor: '#f0f0f0', borderLeftWidth: 4, borderLeftColor: 'transparent' },
  actions: { padding: rs(16), gap: rs(10) },
});

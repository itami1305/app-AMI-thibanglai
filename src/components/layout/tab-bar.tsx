import { Image } from 'expo-image';
import { router, usePathname, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';

import { AppText } from '@/components/ui/app-text';
import { colors, CONTENT_WIDTH, rs, useRoleTheme } from '@/theme';
import { tabs } from './tabs';

/** Thanh tab theo mẫu 1. Màn con không tô sáng tab nào. */
export function TabBar() {
  const theme = useRoleTheme();
  const insets = useSafeAreaInsets();
  const pathname = usePathname().replace(/\/$/, '');
  const student = theme.role === 'student';

  return (
    <View style={[styles.wrap, { paddingBottom: insets.bottom }]}>
      <View style={styles.bar} accessibilityRole="tablist">
        {tabs[theme.role].map((tab) => {
          const on = pathname === tab.href;
          return (
            <Pressable
              key={tab.href}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              onPress={() => (on ? undefined : router.dismissTo(tab.href as Href))}
              style={[styles.tab, on && student && { backgroundColor: theme.accent, ...styles.filled }]}>
              {on && !student ? <View style={[styles.line, { backgroundColor: theme.accent }]} /> : null}
              {tab.activeSvg || tab.inactiveSvg
                ? <SvgXml xml={(on ? tab.activeSvg : tab.inactiveSvg) ?? ''} width={rs(26)} height={rs(26)} />
                : <Image source={on ? tab.active : tab.inactive} style={styles.icon} contentFit="contain" />}
              <AppText size={12.3} weight={on && !student ? 700 : 400} color={on ? (student ? '#200900' : theme.deep) : '#3f454c'} numberOfLines={1}>
                {tab.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: '#dfe3e8' },
  bar: { width: CONTENT_WIDTH, alignSelf: 'center', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: rs(13), height: rs(62) },
  tab: { width: rs(77), height: rs(57), alignItems: 'center', paddingTop: rs(8), gap: rs(2) },
  filled: { borderBottomLeftRadius: rs(8), borderBottomRightRadius: rs(8) },
  line: { position: 'absolute', top: -1, left: rs(4), right: rs(4), height: rs(3.6), borderRadius: rs(1) },
  icon: { width: rs(26), height: rs(26) },
});

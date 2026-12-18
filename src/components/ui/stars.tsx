import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { rs } from '@/theme';
import { iconPaths } from './icon-paths';

interface Props {
  value: number;
  size?: number;
  onChange?: (value: number) => void;
  label?: string;
}

/** Hàng sao; có onChange thì bấm chọn được. */
export function Stars({ value, size = 17, onChange, label = 'Đánh giá' }: Props) {
  return (
    <View style={styles.row} accessible={!onChange} accessibilityLabel={onChange ? undefined : `${value} trên 5 sao`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const icon = (
          <Svg width={rs(size)} height={rs(size)} viewBox="0 0 24 24">
            <Path d={iconPaths.sao} fill={star <= value ? '#e39a00' : '#d3d8e0'} />
          </Svg>
        );
        return onChange ? (
          <Pressable key={star} hitSlop={rs(4)} accessibilityRole="button" accessibilityLabel={`${label}: ${star} sao`} accessibilityState={{ selected: star === value }} onPress={() => onChange(star)}>
            {icon}
          </Pressable>
        ) : (
          <View key={star}>{icon}</View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', gap: rs(3) } });

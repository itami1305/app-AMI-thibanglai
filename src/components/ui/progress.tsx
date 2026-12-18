import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { colors, rs, useRoleTheme } from '@/theme';
import { AppText } from './app-text';

const clamp = (percent: number) => Math.max(0, Math.min(100, percent));

export function ProgressBar({ percent, color, label }: { percent: number; color?: string; label?: string }) {
  const { accent } = useRoleTheme();
  return (
    <View accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max: 100, now: clamp(percent) }} style={styles.track}>
      <View style={[styles.fill, { width: `${clamp(percent)}%`, backgroundColor: color ?? accent }]} />
    </View>
  );
}

export function Ring({ percent, size = 72, stroke = 8, showLabel = true }: { percent: number; size?: number; stroke?: number; showLabel?: boolean }) {
  const { accent } = useRoleTheme();
  const radius = (size - stroke) / 2;
  const round = 2 * Math.PI * radius;
  return (
    <View style={{ width: rs(size), height: rs(size) }}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${size} ${size}`}>
        <Circle cx={size / 2} cy={size / 2} r={radius} stroke={colors.track} strokeWidth={stroke} fill="none" />
        {percent > 0 ? (
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={accent}
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${(round * clamp(percent)) / 100} ${round}`}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        ) : null}
      </Svg>
      {showLabel ? (
        <View style={styles.center}>
          <AppText weight={600}>{percent}%</AppText>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: rs(8), borderRadius: rs(8), backgroundColor: colors.track, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: rs(8) },
  center: { position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' },
});

import Svg, { Path } from 'react-native-svg';

import { colors, rs } from '@/theme';
import { iconPaths } from './icon-paths';

export type IconName = keyof typeof iconPaths;

interface Props {
  name: IconName;
  size?: number;
  color?: string;
  flip?: boolean;
}

export function Icon({ name, size = 20, color = colors.text, flip }: Props) {
  return (
    <Svg width={rs(size)} height={rs(size)} viewBox="0 0 24 24" style={flip ? { transform: [{ scaleX: -1 }] } : undefined}>
      <Path d={iconPaths[name]} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

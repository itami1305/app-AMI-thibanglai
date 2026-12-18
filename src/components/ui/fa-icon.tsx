import Svg, { Path } from 'react-native-svg';

import { colors, rs } from '@/theme';
import { faPaths } from './fa-paths';

export type FaIconName = keyof typeof faPaths;

/** Icon đặc của website; "size" là chiều cao. */
export function FaIcon({ name, size = 16, color = colors.text }: { name: FaIconName; size?: number; color?: string }) {
  const [width, height, path] = faPaths[name];
  return (
    <Svg width={rs((size * width) / height)} height={rs(size)} viewBox={`0 0 ${width} ${height}`}>
      <Path d={path} fill={color} />
    </Svg>
  );
}

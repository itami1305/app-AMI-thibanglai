import { Text, type TextProps } from 'react-native';

import { colors, fontName, rs, useRoleTheme, type Weight } from '@/theme';

interface Props extends TextProps {
  size?: number;
  weight?: Weight;
  color?: string;
  align?: 'left' | 'center' | 'right';
}

/** Chữ của app: font theo vai trò, cỡ chữ theo đơn vị thiết kế. */
export function AppText({ size = 14.2, weight = 400, color = colors.text, align, style, ...props }: Props) {
  const { font } = useRoleTheme();
  return (
    <Text
      maxFontSizeMultiplier={1.3}
      {...props}
      style={[{ fontFamily: fontName(font, weight), fontSize: rs(size), lineHeight: rs(size * 1.4), color, textAlign: align }, style]}
    />
  );
}

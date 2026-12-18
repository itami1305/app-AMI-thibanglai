import { useState, type ReactNode } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { colors, fontName, rs, useRoleTheme } from '@/theme';
import { AppText } from './app-text';

interface Props extends TextInputProps {
  label?: string;
  error?: string;
  left?: ReactNode;
  right?: ReactNode;
}

export function TextField({ label, error, left, right, multiline, style, ...props }: Props) {
  const { font, accent } = useRoleTheme();
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.field}>
      {label ? <AppText weight={600}>{label}</AppText> : null}
      <View style={[styles.box, multiline && styles.multiline, { borderColor: error ? colors.red : focused ? accent : colors.inputBorder }]}>
        {left}
        <TextInput
          accessibilityLabel={label ?? props.placeholder}
          placeholderTextColor="#666668"
          maxFontSizeMultiplier={1.3}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          {...props}
          onFocus={(event) => {
            setFocused(true);
            props.onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            props.onBlur?.(event);
          }}
          style={[styles.input, { fontFamily: fontName(font, 400) }, multiline && styles.inputMultiline, style]}
        />
        {right}
      </View>
      {error ? (
        <AppText size={13.5} weight={600} color={colors.red} accessibilityLiveRegion="polite">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: rs(5) },
  box: { flexDirection: 'row', alignItems: 'center', minHeight: rs(46), borderWidth: 1.2, borderRadius: rs(8), backgroundColor: colors.white, paddingHorizontal: rs(12), gap: rs(10) },
  multiline: { alignItems: 'flex-start', paddingVertical: rs(10) },
  input: { flex: 1, minWidth: 0, height: rs(44), padding: 0, fontSize: rs(15), color: '#111', outlineWidth: 0 },
  inputMultiline: { height: rs(72) },
});

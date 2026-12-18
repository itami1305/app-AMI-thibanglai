import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, type TextInputProps } from 'react-native';

import { TextField } from '@/components/ui/text-field';
import { rs } from '@/theme';

type Props = TextInputProps & { error?: string; label?: string };

export function PhoneField(props: Props) {
  return (
    <TextField
      label="Số điện thoại"
      placeholder="Nhập số điện thoại"
      keyboardType="phone-pad"
      autoComplete="tel"
      textContentType="username"
      left={<Image source={require('@assets/images/dien-thoai.webp')} style={styles.icon} contentFit="contain" />}
      {...props}
    />
  );
}

export function PasswordField({ label = 'Mật khẩu', ...props }: Props) {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      label={label}
      placeholder="Nhập mật khẩu"
      secureTextEntry={!visible}
      autoCapitalize="none"
      autoComplete="current-password"
      left={<Image source={require('@assets/images/khoa.webp')} style={styles.icon} contentFit="contain" />}
      right={
        <Pressable accessibilityRole="button" accessibilityLabel={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} hitSlop={rs(10)} onPress={() => setVisible(!visible)}>
          <Image source={require('@assets/images/mat.webp')} style={[styles.eye, visible && styles.eyeOn]} contentFit="contain" />
        </Pressable>
      }
      {...props}
    />
  );
}

const styles = StyleSheet.create({ icon: { width: rs(24), height: rs(24) }, eye: { width: rs(27), height: rs(21) }, eyeOn: { opacity: 0.5 } });

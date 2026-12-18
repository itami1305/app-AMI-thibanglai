import { Keyboard, Pressable, StyleSheet } from 'react-native';

import { rs, useRoleTheme } from '@/theme';
import { Icon, type IconName } from './icon';

/** Nút biểu tượng ở cuối ô nhập, mở bảng chọn. */
export function PickerButton({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  const { deep } = useRoleTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        Keyboard.dismiss();
        onPress();
      }}
      style={styles.button}>
      <Icon name={icon} color={deep} />
    </Pressable>
  );
}

const styles = StyleSheet.create({ button: { width: rs(44), height: rs(44), marginRight: rs(-12), alignItems: 'center', justifyContent: 'center' } });

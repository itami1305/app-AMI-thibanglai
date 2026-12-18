import { useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { Animated, Modal, Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

interface Props {
  visible: boolean;
  width: number;
  onClose: () => void;
  style?: StyleProp<ViewStyle>;
}

/** Khung ngăn kéo trượt từ trái, dùng cho mọi menu của app. */
export function Drawer({ visible, width, onClose, style, children }: PropsWithChildren<Props>) {
  const translateX = useRef(new Animated.Value(-width)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  // Giữ Modal đến khi trượt ra xong để tránh nháy.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (visible) setMounted(true);
    Animated.parallel([
      Animated.timing(translateX, { toValue: visible ? 0 : -width, duration: 220, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: visible ? 1 : 0, duration: 220, useNativeDriver: true }),
    ]).start(({ finished }) => {
      if (finished && !visible) setMounted(false);
    });
  }, [visible, width, translateX, opacity]);

  return (
    <Modal visible={mounted} transparent animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <Animated.View pointerEvents="auto" style={[styles.overlay, { opacity }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Đóng menu" />
      </Animated.View>
      <Animated.View style={[styles.panel, { width, transform: [{ translateX }] }, style]}>{children}</Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: '#00000080', zIndex: 40 },
  panel: { position: 'absolute', top: 0, bottom: 0, left: 0, zIndex: 50, boxShadow: '4px 0px 12px rgba(0, 0, 0, 0.18)' },
});

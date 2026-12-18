import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { rs } from '@/theme';

/** Xếp các ô nhập theo cột. */
export const FormStack = ({ children }: PropsWithChildren) => <View style={styles.stack}>{children}</View>;

/** Hai ô nhập nằm ngang. */
export const FormPair = ({ children }: PropsWithChildren) => <View style={styles.pair}>{children}</View>;

export const FormCell = ({ children }: PropsWithChildren) => <View style={styles.cell}>{children}</View>;

const styles = StyleSheet.create({ stack: { gap: rs(14) }, pair: { flexDirection: 'row', gap: rs(10) }, cell: { flex: 1, minWidth: 0 } });

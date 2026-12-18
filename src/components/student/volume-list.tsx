import { StyleSheet, View } from 'react-native';

import type { ProgressPart } from '@/api/types';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { ProgressBar } from '@/components/ui/progress';
import { Rows } from '@/components/ui/rows';
import { colors, rs } from '@/theme';
import { partNote, partValue, volumeTone } from '@/utils/progress';

/** Khối lượng đào tạo theo danh sách máy chủ gửi; luật thêm chỉ tiêu thì tự hiện thêm dòng. */
export function VolumeList({ parts }: { parts: ProgressPart[] }) {
  if (parts.length === 0) return <AppText color={colors.muted}>AMI chưa chốt định mức cho khóa của bạn.</AppText>;
  return (
    <Rows>
      {parts.map((part) => {
        const note = partNote(part);
        return (
          <View key={part.key} style={styles.part}>
            <View style={styles.row}>
              <AppText weight={600} style={styles.label}>
                {part.label}
              </AppText>
              <AppText weight={700}>{partValue(part)}</AppText>
              {part.state ? <Badge label={part.state_label} tone={volumeTone(part.state)} /> : null}
            </View>
            {part.percent === null ? null : <ProgressBar percent={part.percent} label={part.label} />}
            {note ? (
              <AppText size={13} color={colors.muted}>
                {note}
              </AppText>
            ) : null}
          </View>
        );
      })}
    </Rows>
  );
}

const styles = StyleSheet.create({
  part: { gap: rs(6) },
  row: { flexDirection: 'row', alignItems: 'center', gap: rs(8) },
  label: { flex: 1 },
});

import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { teacherApi, type ReviewSummary } from '@/api/teacher';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { ConfirmSheet } from '@/components/ui/confirm-sheet';
import { LinkButton } from '@/components/ui/link-button';
import { Stars } from '@/components/ui/stars';
import { useAction } from '@/hooks/use-action';
import { colors, rs } from '@/theme';
import { fullDate } from '@/utils/format';

/** Đánh giá ẩn danh; giáo viên báo được đánh giá không đúng. */
export function ReviewRow({ review, onReported }: { review: ReviewSummary['recent'][number]; onReported: () => Promise<void> }) {
  const [reporting, setReporting] = useState(false);
  const report = useAction('báo đánh giá', teacherApi.reportReview);
  return (
    <View style={styles.item}>
      <View style={styles.row}>
        <Stars value={review.stars} />
        <AppText size={13} color={colors.muted}>
          Buổi {fullDate(review.session_date)}
        </AppText>
      </View>
      {review.comment ? <AppText>{review.comment}</AppText> : null}
      <View style={styles.row}>
        {review.rewarded ? <Badge label="Được thưởng" tone="ok" /> : <View />}
        {review.reported ? <Badge label="Đã báo AMI" tone="wait" /> : <LinkButton title="Báo không đúng" onPress={() => setReporting(true)} />}
      </View>
      <ConfirmSheet
        visible={reporting}
        title="Báo đánh giá không đúng"
        message="AMI sẽ xem lại đánh giá này. Tên học viên vẫn được giữ kín."
        reasonLabel="Lý do"
        confirmLabel="GỬI AMI"
        busy={report.busy}
        onClose={() => setReporting(false)}
        onConfirm={async (reason) => {
          await report.run(review.id, reason);
          setReporting(false);
          await onReported();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({ item: { gap: rs(4) }, row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' } });

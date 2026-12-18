import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { managerApi, type SchoolTeacher } from '@/api/manager';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { ConfirmSheet } from '@/components/ui/confirm-sheet';
import { FormCell, FormPair } from '@/components/ui/form-stack';
import { IconLine } from '@/components/ui/icon-line';
import { useAction } from '@/hooks/use-action';
import { colors, rs } from '@/theme';

const tones = { pending: 'wait', approved: 'ok', rejected: 'bad' } as const;

/** Một giáo viên của trường và nút duyệt. */
export function SchoolTeacherCard({ teacher, onChanged }: { teacher: SchoolTeacher; onChanged: () => Promise<void> }) {
  const [rejecting, setRejecting] = useState(false);
  const review = useAction('duyệt giáo viên', managerApi.review);
  const stop = teacher.status === 'approved';

  const decide = async (status: 'approved' | 'rejected', reason?: string) => {
    if (!(await review.run(teacher.id, status, reason))) return;
    setRejecting(false);
    await onChanged();
  };

  return (
    <Section title={teacher.name} style={styles.card} right={<Badge label={teacher.status_label} tone={tones[teacher.status]} />}>
      <AppText color={colors.muted}>{`${teacher.position_label} • Hạng ${teacher.license_classes.join(', ')}`}</AppText>
      <IconLine icon="goi" text={teacher.phone} />
      {teacher.status_note ? <AppText color={colors.red}>Lý do: {teacher.status_note}</AppText> : null}
      {teacher.can_review ? (
        <FormPair>
          {stop ? null : (
            <FormCell>
              <Button title="Duyệt" busy={review.busy} onPress={() => decide('approved')} />
            </FormCell>
          )}
          {teacher.status === 'rejected' ? null : (
            <FormCell>
              <Button title={stop ? 'Ngừng dạy' : 'Từ chối'} variant="outline" disabled={review.busy} onPress={() => setRejecting(true)} />
            </FormCell>
          )}
        </FormPair>
      ) : null}
      <ConfirmSheet
        visible={rejecting}
        title={stop ? 'Ngừng dạy' : 'Từ chối giáo viên'}
        message={`${teacher.name} sẽ không khai ca và không nhận học viên được.`}
        reasonLabel="Lý do"
        confirmLabel="XÁC NHẬN"
        busy={review.busy}
        onConfirm={(reason) => decide('rejected', reason)}
        onClose={() => setRejecting(false)}
      />
    </Section>
  );
}

const styles = StyleSheet.create({ card: { gap: rs(8) } });

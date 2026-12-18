import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { studentApi, type StudentDocument } from '@/api/student';
import { AppText } from '@/components/ui/app-text';
import { Badge, type Tone } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { Rows } from '@/components/ui/rows';
import { fileUrl } from '@/config/env';
import { useAction } from '@/hooks/use-action';
import { colors, rs } from '@/theme';
import { fullDate } from '@/utils/format';
import { openLink } from '@/utils/links';
import { pickDocument } from '@/utils/pick-document';

const tones: Record<StudentDocument['status'], Tone> = { missing: 'none', pending: 'wait', approved: 'ok', rejected: 'bad' };

export function DocumentList({ documents, onChanged }: { documents: StudentDocument[]; onChanged: () => Promise<void> }) {
  const [current, setCurrent] = useState<string | null>(null);
  const upload = useAction('tải giấy tờ', async (type: string) => {
    const form = await pickDocument(type);
    if (!form) return;
    const result = await studentApi.uploadDocument(form);
    await onChanged();
    return result;
  });

  return (
    <Section title="Giấy tờ">
      <Rows>
        {documents.map(({ type, label, status, status_label, review_note, expires_at, file }) => (
          <View key={type} style={styles.item}>
            <View style={styles.row}>
              <AppText weight={600} style={styles.name}>
                {label}
              </AppText>
              <Badge label={status_label} tone={tones[status]} />
            </View>
            {review_note ? (
              <AppText size={13.5} color={colors.red}>
                {review_note}
              </AppText>
            ) : null}
            {expires_at ? (
              <AppText size={13.5} color={colors.muted}>
                Hạn: {fullDate(expires_at)}
              </AppText>
            ) : null}
            <View style={styles.row}>
              {file ? <Button title="Xem" variant="outline" height={40} size={13.5} onPress={() => openLink(fileUrl(file))} style={styles.button} /> : null}
              {status === 'approved' ? null : (
                <Button
                  title={file ? 'Gửi lại' : 'Tải lên'}
                  icon="tai"
                  variant="outline"
                  height={40}
                  size={13.5}
                  busy={upload.busy && current === type}
                  disabled={upload.busy}
                  onPress={() => {
                    setCurrent(type);
                    void upload.run(type);
                  }}
                  style={styles.button}
                />
              )}
            </View>
          </View>
        ))}
      </Rows>
      <AppText size={13} color={colors.muted} style={styles.note}>
        Ảnh JPG, PNG, WEBP hoặc PDF, tối đa 10 MB.
      </AppText>
    </Section>
  );
}

const styles = StyleSheet.create({
  item: { gap: rs(7) },
  row: { flexDirection: 'row', alignItems: 'center', gap: rs(8) },
  name: { flex: 1 },
  button: { flex: 1 },
  note: { marginTop: rs(10) },
});

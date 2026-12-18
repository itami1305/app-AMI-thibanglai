import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { studentApi } from '@/api/student';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { FieldError } from '@/components/ui/field-error';
import { FormFooter } from '@/components/ui/form-footer';
import { Stars } from '@/components/ui/stars';
import { TextField } from '@/components/ui/text-field';
import { useAction } from '@/hooks/use-action';
import { rs } from '@/theme';
import { reviewCriteria } from '@/utils/review';

export function ReviewForm({ bookingId, onSaved }: { bookingId: number; onSaved: () => Promise<void> }) {
  const [stars, setStars] = useState(0);
  const [criteria, setCriteria] = useState<Record<string, number>>({});
  const [comment, setComment] = useState('');
  const save = useAction('gửi đánh giá', studentApi.review);

  const submit = async () => {
    if (stars === 0) return save.setErrors({ stars: 'Cần chọn số sao.' });
    if (await save.run(bookingId, { stars, criteria, comment: comment.trim() || null })) await onSaved();
  };

  return (
    <>
      <Section title="Đánh giá giáo viên" style={styles.card}>
        <View style={styles.center}>
          <Stars value={stars} size={38} onChange={setStars} label="Chung" />
          <FieldError message={save.errors.stars} />
        </View>
        {reviewCriteria.map(({ key, label }) => (
          <View key={key} style={styles.row}>
            <AppText>{label}</AppText>
            <Stars value={criteria[key] ?? 0} size={26} label={label} onChange={(value) => setCriteria((current) => ({ ...current, [key]: value }))} />
          </View>
        ))}
        <TextField label="Nhận xét (không bắt buộc)" value={comment} onChangeText={setComment} multiline maxLength={1000} error={save.errors.comment} />
        <AppText size={13}>Giáo viên chỉ thấy điểm và nhận xét, không thấy tên bạn.</AppText>
      </Section>
      <FormFooter errors={save.errors}>
        <Button title="GỬI ĐÁNH GIÁ" busy={save.busy} onPress={submit} />
      </FormFooter>
    </>
  );
}

const styles = StyleSheet.create({ card: { gap: rs(13) }, center: { alignItems: 'center', gap: rs(6) }, row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' } });

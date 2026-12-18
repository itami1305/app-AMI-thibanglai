import type { BookingResult } from '@/api/types';
import { colors } from '@/theme';
import { dayLabel, number, time } from '@/utils/format';
import { AppText } from './app-text';
import { Section } from './card';
import { Row, Rows } from './rows';

/** Kết quả một buổi, dùng cho cả học viên và giáo viên. */
export function ResultCard({ result, title }: { result: BookingResult; title: string }) {
  return (
    <>
      <Section title={title}>
        <Rows>
          <Row label="Điểm danh" value={result.present ? 'Có mặt' : 'Vắng'} color={result.present ? colors.green : colors.red} />
          {result.present ? <Row label="Giờ học" value={result.hours === null ? null : `${number(result.hours)} giờ`} /> : null}
          {result.present ? <Row label="Quãng đường" value={result.km === null ? null : `${number(result.km)} km`} /> : null}
          <Row label="Nhận xét" value={result.comment} />
          <Row label="Ghi lúc" value={`${time(result.recorded_at)}, ${dayLabel(result.recorded_at)}`} />
        </Rows>
      </Section>
      <AppText size={13} color={colors.muted}>
        Giờ và km chỉ để theo dõi, không thay số liệu DAT chính thức của trường.
      </AppText>
    </>
  );
}

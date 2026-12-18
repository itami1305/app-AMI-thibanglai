import type { Booking } from '@/api/student';
import { AppText } from '@/components/ui/app-text';
import { Section } from '@/components/ui/card';
import { Row, Rows } from '@/components/ui/rows';
import { Stars } from '@/components/ui/stars';
import { reviewCriteria } from '@/utils/review';

export function ReviewView({ review }: { review: NonNullable<Booking['review']> }) {
  return (
    <Section title="Đánh giá của bạn">
      <Rows>
        <Row label="Chung">
          <Stars value={review.stars} />
        </Row>
        {reviewCriteria
          .filter(({ key }) => review.criteria?.[key])
          .map(({ key, label }) => (
            <Row key={key} label={label}>
              <Stars value={review.criteria[key] ?? 0} />
            </Row>
          ))}
        {review.comment ? <AppText>{review.comment}</AppText> : null}
      </Rows>
    </Section>
  );
}

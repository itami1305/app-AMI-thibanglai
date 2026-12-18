import type { ReviewSummary } from '@/api/teacher';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { RatingCard } from '@/components/teacher/rating-card';
import { ReviewRow } from '@/components/teacher/review-row';
import { AppText } from '@/components/ui/app-text';
import { Section } from '@/components/ui/card';
import { Row, Rows } from '@/components/ui/rows';
import { useApi } from '@/hooks/use-api';
import { colors } from '@/theme';
import { money, number } from '@/utils/format';

export default function ReviewsScreen() {
  const state = useApi<ReviewSummary>('/teacher/reviews', 'tải đánh giá');
  return (
    <AppScreen title="ĐÁNH GIÁ & THƯỞNG" refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state}>
        {({ criteria, reward, recent, ...rating }) => (
          <>
            <RatingCard {...rating} />
            <Section title="Theo tiêu chí">
              <Rows>
                {criteria.map((item) => (
                  <Row key={item.key} label={item.label} value={item.average === null ? null : `${number(item.average)} / 5`} />
                ))}
              </Rows>
            </Section>
            <Section title="Thưởng đánh giá">
              <Rows>
                {reward.months.map((month) => (
                  <Row key={month.label} label={`${month.label}${month.current ? ' (đang tính)' : ''}: ${month.good} đánh giá tốt`} value={money(month.total)} />
                ))}
              </Rows>
            </Section>
            <AppText size={13} color={colors.muted}>{`Mỗi đánh giá từ ${reward.min_stars} sao được thưởng ${money(reward.amount)}. AMI chốt số tiền cuối cùng.`}</AppText>
            <Section title="Đánh giá gần đây">
              {recent.length === 0 ? <AppText color={colors.muted}>Chưa có đánh giá nào.</AppText> : null}
              <Rows>
                {recent.map((review) => (
                  <ReviewRow key={review.id} review={review} onReported={state.reload} />
                ))}
              </Rows>
            </Section>
          </>
        )}
      </AsyncView>
    </AppScreen>
  );
}

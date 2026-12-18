import type { BookingResult } from '@/api/types';
import { Section } from '@/components/ui/card';
import { DetailRow, Rows } from '@/components/ui/rows';
import { number, shortDate, time } from '@/utils/format';

const summary = (item: BookingResult) => (item.present ? ['Có mặt', item.hours !== null && `${number(item.hours)} giờ`, item.km !== null && `${number(item.km)} km`].filter(Boolean).join(', ') : 'Vắng');

export function ResultHistory({ items }: { items: BookingResult[] }) {
  return (
    <Section title="Lịch sử ghi">
      <Rows>
        {items.map((item) => (
          <DetailRow key={item.version} title={`Lần ${item.version}: ${summary(item)}`} detail={`${time(item.recorded_at)} ${shortDate(item.recorded_at)}${item.edit_reason ? ` • Lý do: ${item.edit_reason}` : ''}`} />
        ))}
      </Rows>
    </Section>
  );
}

import { StyleSheet, View } from 'react-native';

import type { Booking } from '@/api/student';
import { AppText } from '@/components/ui/app-text';
import { Badge, bookingTone } from '@/components/ui/badge';
import { colors, rs } from '@/theme';
import { dayLabel, time } from '@/utils/format';
import { SessionTicket } from './session-ticket';

export function BookingSummary({ booking }: { booking: Booking }) {
  return (
    <SessionTicket session={booking.session}>
      <View style={styles.row}>
        <Badge label={booking.status_label} tone={bookingTone(booking.status)} />
        {booking.can_cancel ? (
          <AppText size={13} color={colors.muted} style={styles.note}>
            {`Được hủy đến ${time(booking.cancel_before)}, ${dayLabel(booking.cancel_before)}`}
          </AppText>
        ) : null}
      </View>
      {booking.status_note ? <AppText color={colors.red}>Lý do: {booking.status_note}</AppText> : null}
    </SessionTicket>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', gap: rs(10) }, note: { flex: 1 } });

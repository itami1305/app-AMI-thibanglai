import { useState } from 'react';
import { StyleSheet } from 'react-native';

import type { ExamSchedule } from '@/api/guest';
import { GuestButton } from '@/components/guest/guest-button';
import { openGuest } from '@/components/guest/guest-nav';
import { GuestScreen } from '@/components/guest/guest-screen';
import { PageTitle } from '@/components/guest/page-title';
import { AsyncView, EmptyCard } from '@/components/layout/async-view';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { SelectField } from '@/components/ui/select-field';
import { useApi } from '@/hooks/use-api';
import { colors, rs } from '@/theme';
import { fullDate } from '@/utils/format';
import { monthLabel, scheduleFilters } from '@/utils/schedule';

const NONE = { licenseClass: '', month: '', province: '' };

export default function GuestScheduleScreen() {
  const state = useApi<ExamSchedule[]>('/guest/schedules', 'tải lịch thi');
  const [filter, setFilter] = useState(NONE);
  const { items, classes, months, provinces } = scheduleFilters(state.data ?? [], filter);
  const options = (all: string, values: string[], label = (value: string) => value) => [{ value: '', label: all }, ...values.map((value) => ({ value, label: label(value) }))];

  return (
    <GuestScreen refreshing={state.refreshing} onRefresh={state.refresh}>
      <PageTitle title="Lịch Thi Sát Hạch" text="Tra cứu địa điểm thi theo hạng thi, tháng và tỉnh/thành." />
      <AsyncView state={state}>
        {() => (
          <>
            <Card style={styles.card}>
              <SelectField label="Hạng thi" value={filter.licenseClass} onChange={(licenseClass) => setFilter({ ...filter, licenseClass })} options={options('Tất cả hạng thi', classes, (value) => `Hạng ${value}`)} />
              <SelectField label="Tháng thi" value={filter.month} onChange={(month) => setFilter({ ...filter, month })} options={options('Tất cả tháng', months, monthLabel)} />
              <SelectField label="Tỉnh / thành" value={filter.province} onChange={(province) => setFilter({ ...filter, province })} options={options('Tất cả tỉnh / thành', provinces)} />
              <GuestButton title="Xóa bộ lọc" variant="outline" onPress={() => setFilter(NONE)} />
            </Card>
            <AppText weight={600} color={colors.muted}>{`${items.length} lịch thi phù hợp`}</AppText>
            {items.length === 0 ? <EmptyCard message="Không có lịch thi phù hợp. Hãy thử hạng, tháng hoặc tỉnh/thành khác." /> : null}
            {items.map((item) => (
              <Card key={item.id} style={styles.item}>
                <AppText size={16.5} weight={700}>
                  {item.center}
                </AppText>
                <AppText color={colors.muted}>{`Ngày thi: ${fullDate(item.date)}`}</AppText>
                <AppText color={colors.muted}>{`Địa điểm: ${[item.address, item.province].filter(Boolean).join(', ')}`}</AppText>
                <AppText color={colors.muted}>{`Hạng thi: ${item.license_classes.join(', ')}`}</AppText>
              </Card>
            ))}
          </>
        )}
      </AsyncView>
      <GuestButton title="Xem trường thi gần bạn" variant="outline" onPress={() => openGuest('/guest/schools')} />
    </GuestScreen>
  );
}

const styles = StyleSheet.create({ card: { gap: rs(14), padding: rs(18) }, item: { gap: rs(5), padding: rs(18) } });

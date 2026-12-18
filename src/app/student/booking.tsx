import { router } from 'expo-router';
import { useMemo, useState } from 'react';

import { studentApi } from '@/api/student';
import type { TrainingSession } from '@/api/types';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView, EmptyCard } from '@/components/layout/async-view';
import { DatePicker } from '@/components/student/date-picker';
import { SlotPicker } from '@/components/student/slot-picker';
import { TeacherCard } from '@/components/student/teacher-card';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/card';
import { FormFooter } from '@/components/ui/form-footer';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { addDays, isoDate, shortDate, shortWeekday, time, today } from '@/utils/format';

const DAYS = 14;

export default function BookingScreen() {
  const first = today();
  const [date, setDate] = useState<string | null>(null);
  const [chosen, setChosen] = useState<number | null>(null);
  const state = useApi<TrainingSession[]>(`/student/sessions?from=${first}&days=${DAYS}`, 'tải lịch trống');
  const book = useAction('đặt lịch', studentApi.book);

  const days = useMemo(() => Array.from({ length: DAYS }, (_, index) => addDays(first, index)), [first]);
  const open = new Set(state.data?.filter((session) => (session.seats_left ?? 0) > 0).map((session) => isoDate(session.starts_at)));
  const day = date ?? days.find((item) => open.has(item)) ?? first;
  const sessions = state.data?.filter((session) => isoDate(session.starts_at) === day) ?? [];
  const selected = sessions.find((session) => session.id === chosen);

  const submit = async () => {
    if (!selected) return;
    const result = await book.run(selected.id);
    if (result) {
      setChosen(null);
      router.push(`/student/bookings/${result.data.id}`);
    } else await state.reload();
  };

  return (
    <AppScreen title="ĐẶT LỊCH TẬP XE" refreshing={state.refreshing} onRefresh={state.refresh}>
      <FormFooter>
        <Button
          title={selected ? `ĐẶT LỊCH ${time(selected.starts_at)} • ${shortWeekday(selected.starts_at)} ${shortDate(selected.starts_at)}` : 'CHỌN GIỜ ĐỂ ĐẶT LỊCH'}
          disabled={!selected}
          busy={book.busy}
          onPress={submit}
        />
      </FormFooter>
      <AsyncView state={state} empty={() => (state.meta.blocked_reason as string | null) ?? null}>
        {() => (
          <>
            <DatePicker
              days={days}
              value={day}
              open={open}
              onChange={(next) => {
                setDate(next);
                setChosen(null);
              }}
            />
            <Heading title="Giờ học" />
            {sessions.length > 0 ? <SlotPicker sessions={sessions} value={chosen} onChange={setChosen} /> : <EmptyCard message="Ngày này chưa có ca học. Hãy chọn ngày có chấm vàng." />}
            {selected ? <TeacherCard session={selected} /> : null}
            <Button title="Buổi học của tôi" icon="lich" variant="outline" onPress={() => router.navigate('/student/bookings')} />
          </>
        )}
      </AsyncView>
    </AppScreen>
  );
}

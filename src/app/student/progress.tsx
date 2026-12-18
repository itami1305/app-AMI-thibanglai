import { StyleSheet } from 'react-native';

import type { StudentProgress } from '@/api/student';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { Milestones } from '@/components/student/milestones';
import { VolumeList } from '@/components/student/volume-list';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { Card, Section } from '@/components/ui/card';
import { Hint } from '@/components/ui/hint';
import { ProgressBar } from '@/components/ui/progress';
import { DetailRow, Row, Rows } from '@/components/ui/rows';
import { useApi } from '@/hooks/use-api';
import { colors, rs } from '@/theme';
import { dayLabel, fullDate, number } from '@/utils/format';
import { volumeTone } from '@/utils/progress';

export default function ProgressScreen() {
  const state = useApi<StudentProgress>('/student/progress', 'tải tiến độ');
  return (
    <AppScreen title="TIẾN ĐỘ KHÓA HỌC" refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state}>
        {({ percent, parts, state: volume, state_label, questions, official_checked_on, milestones, road_log }) => (
          <>
            <Card style={styles.total}>
              <AppText size={17} weight={700}>
                {percent}% Hoàn thành khóa học
              </AppText>
              <ProgressBar percent={percent} label="Hoàn thành khóa học" />
            </Card>
            <Section title="Khối lượng đào tạo" right={<Badge label={state_label} tone={volumeTone(volume)} />}>
              <VolumeList parts={parts} />
            </Section>
            {volume === 'unset' ? <Hint>Trường chưa chốt chương trình đào tạo của bạn. Chốt xong, số giờ lý thuyết và thực hành phải học sẽ hiện đủ ở đây.</Hint> : null}
            {parts.length > 0 ? <Hint>{official_checked_on ? `Số chính thức đối chiếu ngày ${fullDate(official_checked_on)}.` : 'Chưa có số liệu chính thức của trường. Số giáo viên ghi chỉ để tham khảo.'}</Hint> : null}
            <Section title="Ôn câu hỏi trên app">
              <Row label="Đã ôn" value={`${number(questions.done)}/${number(questions.total)} câu`} />
            </Section>
            <Section title="Các mốc khóa học">
              {milestones.length > 0 ? <Milestones items={milestones} /> : <AppText color={colors.muted}>Các mốc sẽ hiện khi trường xếp khóa cho bạn.</AppText>}
            </Section>
            <Section title="Nhật ký thực hành DAT">
              {road_log.length === 0 ? (
                <AppText color={colors.muted}>Chưa có buổi đường trường nào.</AppText>
              ) : (
                <Rows>
                  {road_log.map((item) => (
                    <DetailRow key={item.booking_id} title={dayLabel(item.date)} detail={item.hours === null ? null : `${number(item.hours)} giờ`}>
                      <AppText weight={700}>{item.km === null ? '—' : `${number(item.km)} km`}</AppText>
                    </DetailRow>
                  ))}
                </Rows>
              )}
            </Section>
          </>
        )}
      </AsyncView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  total: { gap: rs(8) },
});

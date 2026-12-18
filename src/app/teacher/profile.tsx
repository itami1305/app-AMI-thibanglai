import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import type { TeacherProfile } from '@/api/teacher';
import { AccountLinks } from '@/components/layout/account-links';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { ProfileForm } from '@/components/teacher/profile-form';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card, Section } from '@/components/ui/card';
import { Row, Rows } from '@/components/ui/rows';
import { useApi } from '@/hooks/use-api';
import { colors } from '@/theme';
import { number } from '@/utils/format';

export default function TeacherProfileScreen() {
  const state = useApi<TeacherProfile>('/teacher/profile', 'tải hồ sơ giáo viên');
  return (
    <AppScreen title="CÁ NHÂN" back={{ label: 'Lịch dạy', href: '/teacher' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state}>
        {({ teacher, stats, rating }) => (
          <>
            <Card style={styles.stats}>
              {[
                { label: 'Ca tháng này', value: String(stats.month_sessions) },
                { label: 'Giờ dạy', value: `${number(stats.month_hours)}h` },
                { label: 'Đánh giá', value: rating.average === null ? '—' : number(rating.average) },
              ].map(({ label, value }) => (
                <View key={label} style={styles.stat}>
                  <AppText size={20} weight={700}>
                    {value}
                  </AppText>
                  <AppText size={13} color={colors.muted}>
                    {label}
                  </AppText>
                </View>
              ))}
            </Card>
            <Section title="Thông tin giáo viên">
              <Rows>
                <Row label="Họ tên" value={teacher.name} />
                <Row label="Điện thoại" value={teacher.phone} />
                <Row label="Vai trò" value={teacher.position_label} />
                <Row label="Trường" value={teacher.school} />
                <Row label="Hạng được dạy" value={teacher.license_classes.join(', ')} />
              </Rows>
            </Section>
            <ProfileForm key={[teacher.email, teacher.vehicle_plate, teacher.vehicle_type, teacher.training_ground].join('|')} teacher={teacher} onSaved={state.reload} />
            <Button title="Lịch sát hạch" icon="lich" variant="outline" onPress={() => router.navigate('/teacher/exams')} />
            <Button title="Đổi mật khẩu" variant="outline" onPress={() => router.navigate('/teacher/password')} />
            <AccountLinks />
          </>
        )}
      </AsyncView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({ stats: { flexDirection: 'row' }, stat: { flex: 1, alignItems: 'center' } });

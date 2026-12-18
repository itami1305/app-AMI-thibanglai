import { StyleSheet } from 'react-native';

import { useAppConfig } from '@/components/layout/app-gate';
import { AccountLinks } from '@/components/layout/account-links';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import type { TeacherProfile } from '@/api/teacher';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { logout, refreshAccount } from '@/services/auth';
import { colors, rs } from '@/theme';
import { callPhone } from '@/utils/links';

/** Giáo viên chưa được duyệt chỉ thấy trạng thái hồ sơ. */
export function PendingTeacher() {
  const config = useAppConfig();
  const state = useApi<TeacherProfile>('/teacher/profile', 'tải trạng thái hồ sơ');
  const check = useAction('kiểm tra duyệt', async () => {
    await Promise.all([refreshAccount(), state.reload()]);
  });
  const leave = useAction('đăng xuất', logout);

  return (
    <AppScreen title="HỒ SƠ GIÁO VIÊN" tabs={false}>
      <AsyncView state={state}>
        {({ teacher }) => (
          <Section title={teacher.name} style={styles.card} right={<Badge label={teacher.status_label} tone={teacher.status === 'rejected' ? 'bad' : 'wait'} />}>
            <AppText>
              {teacher.status === 'rejected' ? 'Hồ sơ của bạn chưa được duyệt. Vui lòng liên hệ trường hoặc AMI.' : 'Hồ sơ đang chờ trường hoặc AMI duyệt. Bạn khai ca dạy được ngay sau khi duyệt.'}
            </AppText>
            {teacher.status_note ? <AppText color={colors.red}>Lý do: {teacher.status_note}</AppText> : null}
          </Section>
        )}
      </AsyncView>
      <Button title="Kiểm tra lại" busy={check.busy} onPress={check.run} />
      {config?.hotline ? <Button title={`Gọi ${config.hotline}`} icon="goi" variant="outline" onPress={() => callPhone(config.hotline ?? '')} /> : null}
      <Button title="ĐĂNG XUẤT" variant="outline" busy={leave.busy} onPress={leave.run} />
      <AccountLinks />
    </AppScreen>
  );
}

const styles = StyleSheet.create({ card: { gap: rs(8) } });

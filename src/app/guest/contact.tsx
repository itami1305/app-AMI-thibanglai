import { StyleSheet, View } from 'react-native';

import { GuestScreen } from '@/components/guest/guest-screen';
import { LeadForm } from '@/components/guest/lead-form';
import { PageTitle } from '@/components/guest/page-title';
import { useAppConfig } from '@/components/layout/app-gate';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { FaIcon, type FaIconName } from '@/components/ui/fa-icon';
import { colors, rs, useRoleTheme } from '@/theme';

export default function GuestContactScreen() {
  const { accent, light } = useRoleTheme();
  const config = useAppConfig();
  const infos: [FaIconName, string, string | null | undefined][] = [
    ['phone', 'Hotline tư vấn', config?.hotline],
    ['location-dot', 'Văn phòng ghi danh trung tâm', config?.site.address],
    ['clock', 'Thời gian làm việc', config?.site.hours],
    ['envelope', 'Email', config?.site.email],
  ];
  return (
    <GuestScreen>
      <PageTitle kicker="Kết nối với AMI" title="Tư Vấn Lộ Trình Học & Thi Bằng Lái Miễn Phí" text="Đội ngũ tuyển sinh của AMI giải đáp về thủ tục hồ sơ, lịch khai giảng và sân tập gần nơi bạn sinh sống." />
      {infos.map(([icon, label, value]) =>
        value ? (
          <Card key={label} style={styles.info}>
            <View style={[styles.icon, { backgroundColor: light }]}>
              <FaIcon name={icon} size={18} color={accent} />
            </View>
            <View style={styles.fill}>
              <AppText size={12.5} weight={600} color={colors.muted}>
                {label}
              </AppText>
              <AppText size={15} weight={700} selectable>
                {value}
              </AppText>
            </View>
          </Card>
        ) : null,
      )}
      <Card style={styles.form}>
        <AppText accessibilityRole="header" size={18} weight={700}>
          Gửi Yêu Cầu Tư Vấn Khóa Học
        </AppText>
        <LeadForm submitLabel="Nhận Tư Vấn & Ưu Đãi Học Phí" />
      </Card>
    </GuestScreen>
  );
}

const styles = StyleSheet.create({
  info: { flexDirection: 'row', alignItems: 'center', gap: rs(14) },
  icon: { width: rs(40), height: rs(40), borderRadius: rs(8), alignItems: 'center', justifyContent: 'center' },
  fill: { flex: 1 },
  form: { gap: rs(14), padding: rs(20) },
});

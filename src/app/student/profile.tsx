import { router } from 'expo-router';

import type { StudentProfile } from '@/api/student';
import { AccountLinks } from '@/components/layout/account-links';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { ContactForm } from '@/components/student/contact-form';
import { DocumentList } from '@/components/student/document-list';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { Row, Rows } from '@/components/ui/rows';
import { useApi } from '@/hooks/use-api';
import { colors } from '@/theme';
import { fullDate } from '@/utils/format';

export default function StudentProfileScreen() {
  const state = useApi<StudentProfile>('/student/profile', 'tải hồ sơ');
  return (
    <AppScreen title="HỒ SƠ CÁ NHÂN" back={{ label: 'Trang chủ', href: '/student' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state}>
        {(profile) => (
          <>
            <Section title="Thông tin học viên">
              <Rows>
                <Row label="Họ tên" value={profile.name} />
                <Row label="Ngày sinh" value={profile.birth_date && fullDate(profile.birth_date)} />
                <Row label="CCCD" value={profile.id_number} />
                <Row label="Địa chỉ" value={profile.address} />
                <Row label="Điện thoại" value={profile.phone} />
              </Rows>
            </Section>
            <AppText size={13} color={colors.muted}>
              Thông tin trên do AMI quản lý. Cần sửa, vui lòng liên hệ AMI.
            </AppText>
            <Section title="Khóa học">
              {profile.enrollment ? (
                <Rows>
                  <Row label="Hạng" value={profile.enrollment.license_class} />
                  <Row label="Trường" value={profile.enrollment.school} />
                  <Row label="Khóa" value={profile.enrollment.course_code} />
                  {profile.enrollment.course_name ? <Row label="Tên khóa" value={profile.enrollment.course_name} /> : null}
                  <Row label="Trạng thái" value={profile.enrollment.status_label} />
                </Rows>
              ) : (
                <AppText color={colors.muted}>Chưa ghi danh khóa học.</AppText>
              )}
            </Section>
            {profile.enrollment?.schedule.length ? (
              <Section title="Lịch khóa học">
                <Rows>
                  {profile.enrollment.schedule.map(({ label, date }) => (
                    <Row key={label} label={label} value={fullDate(date)} />
                  ))}
                </Rows>
              </Section>
            ) : null}
            <DocumentList documents={profile.documents} onChanged={state.reload} />
            <ContactForm key={`${profile.email}|${profile.address_detail}`} profile={profile} onSaved={state.reload} />
            <Button title="Đổi mật khẩu" variant="outline" onPress={() => router.push('/student/password')} />
            <AccountLinks />
          </>
        )}
      </AsyncView>
    </AppScreen>
  );
}

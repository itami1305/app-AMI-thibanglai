import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import type { School } from '@/api/guest';
import { GuestButton } from '@/components/guest/guest-button';
import { GuestScreen } from '@/components/guest/guest-screen';
import { LeadSheet, type LeadTarget } from '@/components/guest/lead-sheet';
import { PageTitle } from '@/components/guest/page-title';
import { SchoolCard } from '@/components/guest/school-card';
import { AsyncView } from '@/components/layout/async-view';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { SelectField } from '@/components/ui/select-field';
import { useApi } from '@/hooks/use-api';
import { colors, rs } from '@/theme';

export default function GuestSchoolsScreen() {
  const { province = '', page = '1' } = useLocalSearchParams<{ province?: string; page?: string }>();
  const state = useApi<School[]>(`/guest/schools?page=${page}${province ? `&province=${encodeURIComponent(province)}` : ''}`, 'tải danh sách trường thi');
  const [lead, setLead] = useState<LeadTarget | null>(null);
  const provinces = (state.meta.provinces as string[] | undefined) ?? [];
  const pages = Number(state.meta.total_pages ?? 1);
  const choose = (next: string) => router.setParams({ province: next, page: '1' });
  const open = (next: number) => router.setParams({ page: String(next) });
  const register = (school: School) => setLead({ title: 'Đăng Ký Học Tại Trường', subtitle: school.name, submitLabel: 'Gửi Đăng Ký Học', extra: { exam_school_id: school.id } });

  return (
    <GuestScreen refreshing={state.refreshing} onRefresh={state.refresh}>
      <PageTitle title="Trường Thi Bằng Lái Xe" text="Chọn trường đào tạo và sát hạch gần bạn để đăng ký học." />
      <AsyncView state={state}>
        {(schools) => (
          <>
            <Card style={styles.card}>
              <SelectField label="Tỉnh / thành" value={province} onChange={choose} options={[{ value: '', label: 'Tất cả tỉnh / thành' }, ...provinces.map((name) => ({ value: name, label: name }))]} />
              {province ? <GuestButton title="Xóa bộ lọc" variant="outline" onPress={() => choose('')} /> : null}
              <AppText weight={600} color={colors.muted}>{`${Number(state.meta.total ?? 0)} trường ${province ? `tại ${province}` : 'trên toàn quốc'}`}</AppText>
            </Card>
            {schools.map((school) => (
              <SchoolCard key={school.id} school={school} onRegister={() => register(school)} />
            ))}
            {pages > 1 ? (
              <View style={styles.pages}>
                {Number(page) > 1 ? <GuestButton title="Trang trước" variant="outline" onPress={() => open(Number(page) - 1)} /> : null}
                <AppText weight={600} style={styles.page} align="center">{`Trang ${page}/${pages}`}</AppText>
                {Number(page) < pages ? <GuestButton title="Trang sau" variant="outline" onPress={() => open(Number(page) + 1)} /> : null}
              </View>
            ) : null}
            <AppText size={12.5} color={colors.faint}>
              Thông tin trường mang tính tham khảo; vui lòng xác nhận lịch và địa điểm với tư vấn viên.
            </AppText>
          </>
        )}
      </AsyncView>
      <LeadSheet target={lead} onClose={() => setLead(null)} />
    </GuestScreen>
  );
}

const styles = StyleSheet.create({ card: { gap: rs(14), padding: rs(18) }, pages: { flexDirection: 'row', alignItems: 'center', gap: rs(10) }, page: { flex: 1 } });

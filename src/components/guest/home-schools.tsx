import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import type { School } from '@/api/guest';
import { AsyncView } from '@/components/layout/async-view';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { SelectField } from '@/components/ui/select-field';
import { useApi } from '@/hooks/use-api';
import { colors, rs, useRoleTheme } from '@/theme';
import { GuestButton } from './guest-button';
import { openGuest } from './guest-nav';
import { BlockTitle } from './page-title';

/** Tìm trường theo tỉnh/thành ngay ở trang chủ. */
export function HomeSchools({ onContact }: { onContact: () => void }) {
  const { accent } = useRoleTheme();
  const [province, setProvince] = useState<string | null>(null);
  const all = useApi<School[]>('/guest/schools', 'tải tỉnh/thành có trường');
  const found = useApi<School[]>(province ? `/guest/schools?province=${encodeURIComponent(province)}` : null, 'tìm trường thi');
  const provinces = (all.meta.provinces as string[] | undefined) ?? [];
  const query = province ? `?province=${encodeURIComponent(province)}` : '';

  return (
    <View>
      <BlockTitle title="2) Chọn trường thi gần bạn" />
      <Card style={styles.card}>
        <AppText color="#374151" style={styles.text}>
          Chọn tỉnh/thành để tìm trường thi. Vui lòng xác nhận địa điểm và lịch thi với đơn vị tổ chức.
        </AppText>
        <SelectField label="Bạn đang ở tỉnh/thành nào?" value={province} onChange={setProvince} options={provinces.map((name) => ({ value: name, label: name }))} />
        {province ? (
          <AsyncView state={found} empty={(schools) => schools.length === 0 && 'Chưa có trường thi tại tỉnh/thành này.'}>
            {(schools) => (
              <>
                <AppText color="#374151">{`${Number(found.meta.total ?? schools.length)} trường thi tại ${province}.`}</AppText>
                {schools.slice(0, 5).map((school) => (
                  <View key={school.id} style={[styles.school, { borderLeftColor: accent }]}>
                    <AppText weight={700}>{school.name}</AppText>
                    <AppText size={13.5} color={colors.muted}>
                      {school.address}
                    </AppText>
                    {school.phone ? (
                      <AppText size={13.5} color={colors.muted}>
                        Điện thoại: {school.phone}
                      </AppText>
                    ) : null}
                  </View>
                ))}
              </>
            )}
          </AsyncView>
        ) : (
          <View style={styles.hint}>
            <AppText size={13.5} color={colors.muted}>
              Chọn tỉnh/thành để xem trường thi.
            </AppText>
          </View>
        )}
        <View style={styles.actions}>
          <GuestButton title="Xem khóa học" variant="dark" size={14} onPress={() => openGuest('/guest/courses')} style={styles.action} />
          <GuestButton title="Đăng ký trường thi" variant="outline" size={14} onPress={() => openGuest(`/guest/schools${query}`)} style={styles.action} />
          <GuestButton title="Xem lịch thi" variant="outline" size={14} onPress={() => openGuest('/guest/schedule')} style={styles.action} />
          <GuestButton title="Hỏi tư vấn địa điểm" variant="outline" size={14} onPress={onContact} style={styles.action} />
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: rs(14), padding: rs(18) },
  text: { lineHeight: rs(22) },
  school: { gap: rs(4), padding: rs(14), borderRadius: rs(8), borderLeftWidth: 4, backgroundColor: '#f7f7f9' },
  hint: { padding: rs(16), borderRadius: rs(8), backgroundColor: '#f7f7f9' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: rs(10) },
  action: { flexGrow: 1 },
});

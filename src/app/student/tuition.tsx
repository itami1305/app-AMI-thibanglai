import { StyleSheet } from 'react-native';

import type { Tuition } from '@/api/student';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { Card, Section } from '@/components/ui/card';
import { ProgressBar } from '@/components/ui/progress';
import { DetailRow, Row, Rows } from '@/components/ui/rows';
import { useApi } from '@/hooks/use-api';
import { colors, rs } from '@/theme';
import { fullDate, money } from '@/utils/format';

export default function TuitionScreen() {
  const state = useApi<Tuition>('/student/tuition', 'tải học phí');
  return (
    <AppScreen title="HỌC PHÍ & CÔNG NỢ" back={{ label: 'Trang chủ', href: '/student' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state} empty={({ charges, payments }) => charges.length + payments.length === 0 && 'AMI chưa ghi học phí cho bạn.'}>
        {({ total, paid, debt, charges, installments, payments, bank }) => (
          <>
            <Card style={styles.total}>
              <AppText color={colors.muted}>Còn phải đóng</AppText>
              <AppText size={26} weight={700} color={debt > 0 ? colors.red : colors.green}>
                {money(debt)}
              </AppText>
              <ProgressBar percent={total > 0 ? (paid / total) * 100 : 0} label="Đã đóng" />
              <AppText size={13.5}>{`Đã đóng ${money(paid)} / ${money(total)}`}</AppText>
            </Card>
            {installments.length > 0 ? (
              <Section title="Các đợt đóng">
                <Rows>
                  {installments.map((item) => (
                    <DetailRow key={item.id} title={item.name} detail={`Hạn ${fullDate(item.due_date)} • ${money(item.amount)}${!item.paid && item.remaining < item.amount ? `\nCòn ${money(item.remaining)}` : ''}`}>
                      <Badge label={item.paid ? 'Đã đóng' : item.overdue ? 'Quá hạn' : 'Chưa đóng'} tone={item.paid ? 'ok' : item.overdue ? 'bad' : 'wait'} />
                    </DetailRow>
                  ))}
                </Rows>
              </Section>
            ) : null}
            <Section title="Khoản phí">
              <Rows>
                {charges.map((item) => (
                  <Row key={item.id} label={item.name} value={money(item.amount)} />
                ))}
              </Rows>
            </Section>
            <Section title="Lịch sử đóng">
              {payments.length === 0 ? <AppText color={colors.muted}>Chưa có lần đóng nào.</AppText> : null}
              <Rows>
                {payments.map((item) => (
                  <DetailRow key={item.id} title={money(item.amount)} detail={[fullDate(item.paid_at), item.method, item.note].filter(Boolean).join(' • ')} />
                ))}
              </Rows>
            </Section>
            {bank && debt > 0 ? (
              <Section title="Chuyển khoản">
                <Rows>
                  <Row label="Ngân hàng" value={bank.name} />
                  <Row label="Số tài khoản">
                    <AppText weight={700} selectable>
                      {bank.account}
                    </AppText>
                  </Row>
                  <Row label="Chủ tài khoản" value={bank.owner} />
                  <Row label="Nội dung">
                    <AppText weight={700} selectable>
                      {bank.content}
                    </AppText>
                  </Row>
                </Rows>
              </Section>
            ) : null}
            <AppText size={13} color={colors.muted}>
              Số liệu cập nhật sau khi AMI xác nhận khoản đóng.
            </AppText>
          </>
        )}
      </AsyncView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({ total: { gap: rs(7) } });

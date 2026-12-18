import type { LicenseClass } from '@/api/guest';
import { ExamSetup } from '@/components/guest/exam-setup';
import { GuestButton } from '@/components/guest/guest-button';
import { openGuest } from '@/components/guest/guest-nav';
import { GuestScreen } from '@/components/guest/guest-screen';
import { AsyncView } from '@/components/layout/async-view';
import { AppText } from '@/components/ui/app-text';
import { useApi } from '@/hooks/use-api';
import { colors } from '@/theme';

export default function GuestExamScreen() {
  const state = useApi<LicenseClass[]>('/guest/theory/classes', 'tải hạng bằng');
  return (
    <GuestScreen refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state} empty={(classes) => classes.length === 0 && 'Chưa có hạng bằng để ôn.'}>
        {(classes) => <ExamSetup classes={classes} />}
      </AsyncView>
      <GuestButton title="Xem 60 câu điểm liệt kèm đáp án" variant="outline" size={14} onPress={() => openGuest('/guest/critical')} />
      <AppText size={12} align="center" color={colors.faint}>
        Cấu trúc đề thi thử theo Thông tư 108/2026/TT-BCA (áp dụng từ 01/03/2027). Câu hỏi và đáp án theo bộ 600 câu của Cục CSGT; bộ 250 câu (A1, A) và 300 câu (B1) theo Công văn 2262/CSGT-P5. AMI không phải cơ quan nhà nước.
      </AppText>
    </GuestScreen>
  );
}

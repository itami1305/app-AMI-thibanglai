import type { School } from '@/api/manager';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { SchoolActions } from '@/components/manager/school-actions';
import { SchoolInfo } from '@/components/manager/school-info';
import { AppText } from '@/components/ui/app-text';
import { useApi } from '@/hooks/use-api';
import { colors } from '@/theme';

/** Giáo viên dạy chỉ xem; giáo viên điều hành có thêm các nút quản lý. */
export default function SchoolScreen() {
  const state = useApi<School>('/teacher/school', 'tải thông tin trường');
  return (
    <AppScreen title="TRƯỜNG" refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state}>
        {(school) => (
          <>
            <SchoolInfo school={school} />
            {school.can_manage ? <SchoolActions school={school} /> : null}
            <AppText size={13} color={colors.muted}>
              {school.can_manage ? 'Tên trường, loại cơ sở và giấy phép do AMI đối chiếu. Cần đổi thì liên hệ AMI.' : 'Thông tin do giáo viên điều hành của trường và AMI cập nhật. Cần sửa thì liên hệ giáo viên điều hành.'}
            </AppText>
          </>
        )}
      </AsyncView>
    </AppScreen>
  );
}

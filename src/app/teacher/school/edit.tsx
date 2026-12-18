import { Redirect, router } from 'expo-router';

import type { School } from '@/api/manager';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { SchoolForm } from '@/components/manager/school-form';
import { useApi } from '@/hooks/use-api';

export default function EditSchoolScreen() {
  const state = useApi<School>('/teacher/school', 'tải thông tin trường');
  return (
    <AppScreen title="SỬA THÔNG TIN TRƯỜNG" back={{ label: 'Trường', href: '/teacher/school' }}>
      <AsyncView state={state}>{(school) => (school.can_manage ? <SchoolForm school={school} onSaved={() => router.dismissTo('/teacher/school')} /> : <Redirect href="/teacher/school" />)}</AsyncView>
    </AppScreen>
  );
}

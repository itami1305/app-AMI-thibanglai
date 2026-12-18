import { Stack } from 'expo-router';

import { PendingTeacher } from '@/components/teacher/pending-teacher';
import { useAuth } from '@/services/auth';
import { RoleContext, roleThemes } from '@/theme';

export const unstable_settings = { initialRouteName: 'index' };

export default function TeacherLayout() {
  const { session } = useAuth();
  return (
    <RoleContext.Provider value={roleThemes.teacher}>
      {session?.account.teacher_status === 'approved' ? <Stack screenOptions={{ headerShown: false, animation: 'none' }} /> : <PendingTeacher />}
    </RoleContext.Provider>
  );
}

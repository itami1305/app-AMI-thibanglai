import { Stack } from 'expo-router';

import { RoleContext, roleThemes } from '@/theme';

export const unstable_settings = { initialRouteName: 'index' };

export default function StudentLayout() {
  return (
    <RoleContext.Provider value={roleThemes.student}>
      <Stack screenOptions={{ headerShown: false, animation: 'none' }} />
    </RoleContext.Provider>
  );
}

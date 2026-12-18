import { Stack } from 'expo-router';

import { guestTheme, RoleContext } from '@/theme';

export const unstable_settings = { initialRouteName: 'index' };

/** Nhóm màn xem được khi chưa đăng nhập, theo bản mobile của website. */
export default function GuestLayout() {
  return (
    <RoleContext.Provider value={guestTheme}>
      <Stack screenOptions={{ headerShown: false, animation: 'none' }} />
    </RoleContext.Provider>
  );
}

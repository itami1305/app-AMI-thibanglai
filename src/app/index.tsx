import { Redirect } from 'expo-router';

import { useAuth } from '@/services/auth';

/** Lần đầu mở app thì vào trang khách; máy đã từng đăng nhập thì vào màn đăng nhập. */
export default function Index() {
  const { session, returning } = useAuth();
  if (!session) return <Redirect href={returning ? '/login' : '/guest'} />;
  return <Redirect href={session.account.role === 'student' ? '/student' : '/teacher'} />;
}

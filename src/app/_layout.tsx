import { BeVietnamPro_400Regular, BeVietnamPro_500Medium, BeVietnamPro_600SemiBold, BeVietnamPro_700Bold } from '@expo-google-fonts/be-vietnam-pro';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { Roboto_400Regular, Roboto_500Medium, Roboto_600SemiBold, Roboto_700Bold } from '@expo-google-fonts/roboto';
import { useFonts } from 'expo-font';
import { Stack, usePathname, type ErrorBoundaryProps } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppGate } from '@/components/layout/app-gate';
import { CrashView } from '@/components/layout/crash-view';
import { ToastHost } from '@/components/ui/toast-host';
import { restoreSession, useAuth } from '@/services/auth';
import { flushLogs, handleError, installGlobalHandlers, setCurrentScreen } from '@/services/errors';

void SplashScreen.preventAutoHideAsync();
installGlobalHandlers();
void restoreSession();
void flushLogs();

export function ErrorBoundary(props: ErrorBoundaryProps) {
  return <CrashView {...props} />;
}

export default function RootLayout() {
  const { ready, session } = useAuth();
  const pathname = usePathname();
  const [loaded, fontError] = useFonts({
    Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold,
    Roboto_400Regular, Roboto_500Medium, Roboto_600SemiBold, Roboto_700Bold,
    BeVietnamPro_400Regular, BeVietnamPro_500Medium, BeVietnamPro_600SemiBold, BeVietnamPro_700Bold,
  });
  const started = ready && (loaded || fontError !== null);

  useEffect(() => setCurrentScreen(pathname), [pathname]);
  useEffect(() => {
    if (fontError) handleError(fontError, { action: 'tải phông chữ', silent: true });
  }, [fontError]);
  useEffect(() => {
    if (started) void SplashScreen.hideAsync();
  }, [started]);

  if (!started) return null;
  const role = session?.account.role;
  return (
    <SafeAreaProvider>
      <AppGate>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Protected guard={!session}>
            <Stack.Screen name="guest" />
            <Stack.Screen name="login" />
            <Stack.Screen name="register" />
          </Stack.Protected>
          <Stack.Protected guard={role === 'student'}>
            <Stack.Screen name="student" />
          </Stack.Protected>
          <Stack.Protected guard={role === 'teacher'}>
            <Stack.Screen name="teacher" />
          </Stack.Protected>
        </Stack>
      </AppGate>
      <ToastHost />
    </SafeAreaProvider>
  );
}

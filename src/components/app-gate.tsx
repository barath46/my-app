import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { SplashScreen } from '@/components/splash-screen';
import { AuthStatus, useAuth } from '@/contexts/AuthContext';
import { useGlobal } from '@/contexts/GlobalContext';

// Minimum time to show splash, prevents a flash for near-instant auth resolution.
// Increase this if you load custom fonts or other async resources on startup.
const MINIMUM_SPLASH_DURATION_MS = 500;

export function AppGate() {
  const { status, isAuthenticated } = useAuth();
  const { isLoadingCurrentUser } = useGlobal();
  const isResolvingAuth = status === AuthStatus.Initial;

  const [shouldKeepSplashVisible, setShouldKeepSplashVisible] = useState(true);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setShouldKeepSplashVisible(false);
    }, MINIMUM_SPLASH_DURATION_MS);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  // TODO: If loading custom fonts, add `useFonts` here and include
  // `(!fontsLoaded && !fontsError)` in the condition below.
  const shouldShowSplash =
    shouldKeepSplashVisible || isResolvingAuth || isLoadingCurrentUser;

  if (shouldShowSplash) {
    return <SplashScreen />;
  }

  return (
    <>
      <AnimatedSplashOverlay />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={!isAuthenticated}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
        </Stack.Protected>

        <Stack.Protected guard={isAuthenticated}>
          <Stack.Screen name="(app)" />
        </Stack.Protected>
      </Stack>
    </>
  );
}

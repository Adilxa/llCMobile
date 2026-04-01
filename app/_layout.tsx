import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useSegments, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { storage } from '@/lib/storage';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const segments = useSegments();
  const router = useRouter();

  const [isReady, setIsReady] = useState(false);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);
  const [hasSubscription, setHasSubscription] = useState(false);

  // Проверка состояния при загрузке
  useEffect(() => {
    const checkAppState = async () => {
      try {
        const [seenOnboarding, activeSubscription] = await Promise.all([
          storage.getHasSeenOnboarding(),
          storage.getHasActiveSubscription(),
        ]);

        setHasSeenOnboarding(seenOnboarding);
        setHasSubscription(activeSubscription);
        setIsReady(true);
      } catch (error) {
        console.error('Error checking app state:', error);
        setIsReady(true);
      }
    };

    checkAppState();
  }, []);

  // Навигация на основе состояния
  useEffect(() => {
    if (!isReady) return;

    const inOnboarding = segments[0] === '(onboarding)';
    const inPaywall = segments[0] === '(paywall)';
    const inTabs = segments[0] === '(tabs)';

    // Логика навигации:
    // 1. Если не видел онбординг -> онбординг
    // 2. Если видел онбординг, но нет подписки -> paywall
    // 3. Если есть подписка -> главный экран

    if (!hasSeenOnboarding && !inOnboarding) {
      router.replace('/(onboarding)');
    } else if (hasSeenOnboarding && !hasSubscription && !inPaywall) {
      router.replace('/(paywall)');
    } else if (hasSubscription && !inTabs) {
      router.replace('/(tabs)');
    }
  }, [isReady, hasSeenOnboarding, hasSubscription, segments]);

  if (!isReady) {
    return null; // Можно показать splash screen
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(paywall)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

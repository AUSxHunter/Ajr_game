import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { getDatabase } from '@/db/database';
import { useStatsStore } from '@/store/index';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const loadStats = useStatsStore(s => s.loadStats);

  const [fontsLoaded, fontError] = useFonts({
    'Orbitron-Bold': require('../../assets/fonts/Orbitron-Bold.ttf'),
    'Orbitron-Regular': require('../../assets/fonts/Orbitron-Regular.ttf'),
    'Inter-Regular': require('../../assets/fonts/Inter-Regular.ttf'),
  });

  useEffect(() => {
    async function init() {
      try {
        await getDatabase();
        await loadStats();
      } catch (e) {
        console.warn('DB init error:', e);
      } finally {
        if (fontsLoaded || fontError) {
          await SplashScreen.hideAsync();
        }
      }
    }
    init();
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

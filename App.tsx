// ── Imports ───────────────────────────────────────
import { useEffect } from 'react';
import { useFonts } from '@expo-google-fonts/tajawal';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import RootNavigator from './src/navigation/RootNavigator';
import { fontAssets } from './src/theme/typography';

// ── Constants ───────────────────────────────────────
// Keeps the native splash visible until the fonts are ready.
SplashScreen.preventAutoHideAsync();

// ── Component ───────────────────────────────────────
export default function App() {
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  // On a font error the app still opens with the system font instead of hanging.
  const isReady = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (isReady) SplashScreen.hideAsync();
  }, [isReady]);

  if (!isReady) return null;

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <RootNavigator />
    </SafeAreaProvider>
  );
}
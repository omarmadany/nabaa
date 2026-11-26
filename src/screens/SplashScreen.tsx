// ── Imports ───────────────────────────────────────
import { useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import LogoIcon from '../components/LogoIcon';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';

// ── Types ───────────────────────────────────────
type SplashScreenProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;

// ── Constants ───────────────────────────────────────
const SPLASH_DURATION_MS = 2000;
const DESIGN_FRAME_WIDTH = 440;
const DESIGN_LOGO_WIDTH = 152.44;

// ── Helpers ───────────────────────────────────────
// Scaling by the shorter screen side keeps the Figma proportions in landscape and on tablets.
const calculateLogoWidth = (screenWidth: number, screenHeight: number): number =>
  Math.min(screenWidth, screenHeight) * (DESIGN_LOGO_WIDTH / DESIGN_FRAME_WIDTH);

// ── Component ───────────────────────────────────────
export default function SplashScreen({ navigation }: SplashScreenProps) {
  const { width, height } = useWindowDimensions();

  useEffect(() => {
    // replace (not navigate) so the back button never returns to the splash.
    const timerId = setTimeout(() => navigation.replace('Gender'), SPLASH_DURATION_MS);
    return () => clearTimeout(timerId);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <LogoIcon width={calculateLogoWidth(width, height)} />
    </View>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
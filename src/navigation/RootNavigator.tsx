// ── Imports ───────────────────────────────────────
import {
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ProgressBar from '../components/ProgressBar';
import BodyMetricsScreen from '../screens/BodyMetricsScreen';
import GenderScreen from '../screens/GenderScreen';
import NameScreen from '../screens/NameScreen';
import SplashScreen from '../screens/SplashScreen';
import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { RootStackParamList } from './types';
import ReviewDataScreen from '../screens/ReviewDataScreen';

// ── Constants ───────────────────────────────────────
const Stack = createNativeStackNavigator<RootStackParamList>();
const INITIAL_ROUTE = 'Splash';
const TOTAL_STEPS = 3;
const DESIGN_TOP_GAP = 52;
// Which screens show the bar, and which step each one is.
const STEP_BY_ROUTE: Partial<Record<keyof RootStackParamList, number>> = {
  Gender: 1,
  BodyMetrics: 2,
  Name: 3,
};

const navigationRef = createNavigationContainerRef<RootStackParamList>();

// ── Component ───────────────────────────────────────
export default function RootNavigator() {
  const { width: screenWidth } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);
  const [step, setStep] = useState<number>(0);

  const updateStep = (): void => {
    const routeName = navigationRef.getCurrentRoute()?.name as
      | keyof RootStackParamList
      | undefined;
    setStep((routeName && STEP_BY_ROUTE[routeName]) || 0);
  };

  return (
    <View style={styles.container}>
      <NavigationContainer
        ref={navigationRef}
        onReady={updateStep}
        onStateChange={updateStep}
      >
        <Stack.Navigator
          initialRouteName={INITIAL_ROUTE}
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            animationDuration: 150,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Gender" component={GenderScreen} />
          <Stack.Screen name="BodyMetrics" component={BodyMetricsScreen} />
          <Stack.Screen name="Name" component={NameScreen} />
          <Stack.Screen name="ReviewData" component={ReviewDataScreen} />
        </Stack.Navigator>
      </NavigationContainer>

      {step > 0 && (
        <View
          pointerEvents="none"
          style={[
            styles.barOverlay,
            { top: insets.top + scale(DESIGN_TOP_GAP) },
          ]}
        >
          <ProgressBar totalSteps={TOTAL_STEPS} currentStep={step} />
        </View>
      )}
    </View>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  barOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
});
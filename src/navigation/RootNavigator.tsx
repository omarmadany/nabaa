// ── Imports ───────────────────────────────────────
import {
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useCallback, useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ProgressBar from '../components/ProgressBar';
import BodyMetricsScreen from '../screens/BodyMetricsScreen';
import DailyGoalResultScreen from '../screens/DailyGoalResultScreen';
import GenderScreen from '../screens/GenderScreen';
import HomeScreen from '../screens/HomeScreen';
import NameScreen from '../screens/NameScreen';
import ReviewDataScreen from '../screens/ReviewDataScreen';
import SplashScreen from '../screens/SplashScreen';
import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { RootStackParamList } from './types';

// ── Constants ───────────────────────────────────────
type RouteName = keyof RootStackParamList;

const Stack = createNativeStackNavigator<RootStackParamList>();
const INITIAL_ROUTE: RouteName = 'Splash';
const TOTAL_STEPS = 3;
const DESIGN_TOP_GAP = 52;
const NO_STEP = 0;

// Maps a route to the onboarding step it belongs to; unlisted routes show no bar.
const STEP_BY_ROUTE: Partial<Record<RouteName, number>> = {
  Gender: 1,
  BodyMetrics: 2,
  Name: 3,
};

const navigationRef = createNavigationContainerRef<RootStackParamList>();

// ── Helpers ───────────────────────────────────────
function resolveStepForRoute(routeName: RouteName | undefined): number {
  if (!routeName) return NO_STEP;
  return STEP_BY_ROUTE[routeName] ?? NO_STEP;
}

function getCurrentRouteName(): RouteName | undefined {
  return navigationRef.getCurrentRoute()?.name as RouteName | undefined;
}

// ── Component ───────────────────────────────────────
export default function RootNavigator() {
  const { width: screenWidth } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState<number>(NO_STEP);

  const scaleByWidth = useCallback(
    (designValue: number): number => scaleToWidth(designValue, screenWidth),
    [screenWidth],
  );

  const syncProgressStep = useCallback((): void => {
    setStep(resolveStepForRoute(getCurrentRouteName()));
  }, []);

  const showProgressBar = step > NO_STEP;
  const barTopOffset = insets.top + scaleByWidth(DESIGN_TOP_GAP);

  return (
    <View style={styles.container}>
      <NavigationContainer
        ref={navigationRef}
        onReady={syncProgressStep}
        onStateChange={syncProgressStep}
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
          <Stack.Screen
            name="DailyGoalResult"
            component={DailyGoalResultScreen}
          />
          <Stack.Screen name="Home" component={HomeScreen} />
        </Stack.Navigator>
      </NavigationContainer>

      {showProgressBar && (
        <View
          pointerEvents="none"
          style={[styles.barOverlay, { top: barTopOffset }]}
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
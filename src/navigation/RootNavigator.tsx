// ── Imports ───────────────────────────────────────
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BodyMetricsScreen from '../screens/BodyMetricsScreen';
import GenderScreen from '../screens/GenderScreen';
import SplashScreen from '../screens/SplashScreen';
import { RootStackParamList } from './types';

// ── Constants ───────────────────────────────────────
const Stack = createNativeStackNavigator<RootStackParamList>();
const INITIAL_ROUTE = 'Splash';

// ── Component ───────────────────────────────────────
export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={INITIAL_ROUTE}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Gender" component={GenderScreen} />
        <Stack.Screen name="BodyMetrics" component={BodyMetricsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
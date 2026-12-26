// ── Imports ───────────────────────────────────────
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';

import GoalCard from '../components/GoalCard';
import type { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';

// ── Types ───────────────────────────────────────
type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

// ── Screen ───────────────────────────────────────
export default function HomeScreen({ route }: HomeScreenProps) {
  return (
    <View style={styles.container}>
      <GoalCard goalMl={route.params.goalMl} />
    </View>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.homeBackground },
});
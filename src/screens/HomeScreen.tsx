// ── Imports ───────────────────────────────────────
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../theme/colors';

// ── Screen ───────────────────────────────────────
export default function HomeScreen() {
  return <SafeAreaView style={styles.container} />;
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.homeBackground },
});
// ── Imports ───────────────────────────────────────
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';

// ── Constants ───────────────────────────────────────
const SCREEN_TITLE = 'Select your gender';
const TITLE_FONT_SIZE = 18;

// ── Component ───────────────────────────────────────
export default function GenderScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{SCREEN_TITLE}</Text>
    </View>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: colors.textPrimary,
    fontSize: TITLE_FONT_SIZE,
  },
});
// ── Imports ───────────────────────────────────────
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProgressBar from '../components/ProgressBar';
import StepHeader from '../components/StepHeader';
import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';

// ── Constants ───────────────────────────────────────
const TOTAL_STEPS = 3;
const CURRENT_STEP = 1;
const SCREEN_TITLE = 'Select your gender';
const SCREEN_SUBTITLE = 'We will calculate your recommended water intake';
// Figma: progress bar at Y=108, mock status bar ends at Y=56 (12 + 44).
// The real status bar is handled by SafeAreaView, so only the 52 gap is added.
const DESIGN_TOP_GAP = 52;
const DESIGN_PROGRESS_TO_TITLE_GAP = 33;

// ── Component ───────────────────────────────────────
export default function GenderScreen() {
  const { width: screenWidth } = useWindowDimensions();
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ marginTop: scale(DESIGN_TOP_GAP) }}>
        <ProgressBar totalSteps={TOTAL_STEPS} currentStep={CURRENT_STEP} />
      </View>
      <View style={{ marginTop: scale(DESIGN_PROGRESS_TO_TITLE_GAP) }}>
        <StepHeader title={SCREEN_TITLE} subtitle={SCREEN_SUBTITLE} />
      </View>
    </SafeAreaView>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
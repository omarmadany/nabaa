// ── Imports ───────────────────────────────────────
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProgressBar from '../components/ProgressBar';
import StepHeader from '../components/StepHeader';
import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';

// ── Constants ───────────────────────────────────────
const TOTAL_STEPS = 3;
const CURRENT_STEP = 2;
const SCREEN_TITLE = 'Select height, weight, and age';
const SCREEN_SUBTITLE =
  'Enter your age, height in centimeters, and weight in kilograms to help us calculate your daily water intake and set a suitable goal for you.';
// Same top layout as GenderScreen: progress bar at Y=108, title at Y=145.
const DESIGN_TOP_GAP = 52;
const DESIGN_PROGRESS_TO_TITLE_GAP = 33;
// Figma: title ends at Y=174 and the subtitle starts at Y=174.
const DESIGN_TITLE_SUBTITLE_GAP = 0;

// ── Component ───────────────────────────────────────
export default function BodyMetricsScreen() {
  const { width: screenWidth } = useWindowDimensions();
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={{ marginTop: scale(DESIGN_TOP_GAP) }}>
          <ProgressBar totalSteps={TOTAL_STEPS} currentStep={CURRENT_STEP} />
        </View>
        <View style={{ marginTop: scale(DESIGN_PROGRESS_TO_TITLE_GAP) }}>
          <StepHeader
            title={SCREEN_TITLE}
            subtitle={SCREEN_SUBTITLE}
            align="left"
            subtitleGap={DESIGN_TITLE_SUBTITLE_GAP}
          />
        </View>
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
  content: {
    flex: 1,
  },
});
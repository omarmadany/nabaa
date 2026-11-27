// ── Imports ───────────────────────────────────────
import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';

// ── Types ───────────────────────────────────────
type ProgressBarProps = {
  totalSteps: number;
  currentStep: number;
};

// ── Constants ───────────────────────────────────────
const DESIGN_BAR_WIDTH = 353;
const DESIGN_SEGMENT_HEIGHT = 6;
const DESIGN_SEGMENT_GAP = 10;
const DESIGN_SEGMENT_RADIUS = 2;

// ── Component ───────────────────────────────────────
export default function ProgressBar({ totalSteps, currentStep }: ProgressBarProps) {
  const { width: screenWidth } = useWindowDimensions();

  if (totalSteps < 1) return null;

  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);

  return (
    <View
      style={[
        styles.container,
        { width: scale(DESIGN_BAR_WIDTH), gap: scale(DESIGN_SEGMENT_GAP) },
      ]}
    >
      {Array.from({ length: totalSteps }, (_, index) => (
        <View
          key={index}
          style={[
            styles.segment,
            {
              height: scale(DESIGN_SEGMENT_HEIGHT),
              borderRadius: scale(DESIGN_SEGMENT_RADIUS),
              backgroundColor: index < currentStep ? colors.primary : colors.progressTrack,
            },
          ]}
        />
      ))}
    </View>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    direction: 'ltr',
    alignSelf: 'center',
  },
  segment: {
    flex: 1,
  },
});
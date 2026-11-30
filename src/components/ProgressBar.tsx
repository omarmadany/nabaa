// ── Imports ───────────────────────────────────────
import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, useWindowDimensions } from 'react-native';

import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';

// ── Types ───────────────────────────────────────
type ProgressBarProps = {
  totalSteps: number;
  currentStep: number;
};

type SegmentProps = {
  filled: boolean;
  height: number;
  radius: number;
};

// ── Constants ───────────────────────────────────────
const DESIGN_BAR_WIDTH = 353;
const DESIGN_SEGMENT_HEIGHT = 6;
const DESIGN_SEGMENT_GAP = 10;
const DESIGN_SEGMENT_RADIUS = 2;
const FILL_MS = 250;

// ── Segment ───────────────────────────────────────
function Segment({ filled, height, radius }: SegmentProps) {
  // 0 = track color, 1 = primary color.
  const progress = useRef(new Animated.Value(filled ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: filled ? 1 : 0,
      duration: FILL_MS,
      useNativeDriver: false, // Color interpolation needs the JS driver.
    }).start();
  }, [filled, progress]);

  const backgroundColor = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.progressTrack, colors.primary],
  });

  return (
    <Animated.View
      style={[styles.segment, { height, borderRadius: radius, backgroundColor }]}
    />
  );
}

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
        <Segment
          key={index}
          filled={index < currentStep}
          height={scale(DESIGN_SEGMENT_HEIGHT)}
          radius={scale(DESIGN_SEGMENT_RADIUS)}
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
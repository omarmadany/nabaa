// ── Imports ───────────────────────────────────────
import { useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

// ── Types ───────────────────────────────────────
type SecondaryButtonProps = {
  label: string;
  onPress: () => void;
};

// ── Constants (Figma) ───────────────────────────────────────
// Figma: rectangle 318 x 51, radius 28, fill 4796E7 at 19%.
const DESIGN_BUTTON_WIDTH = 318;
const DESIGN_BUTTON_HEIGHT = 51;
const DESIGN_BUTTON_RADIUS = 28;
const DESIGN_LABEL_FONT_SIZE = 20;
// Shown only while pressing (the button is text-only at rest).
const COLOR_PRESS_FILL = 'rgba(71, 150, 231, 0.19)';

// ── Animation ───────────────────────────────────────
const FILL_IN_MS = 220;
const FILL_OUT_MS = 180;
const PRESS_IN_MS = 90;
const PRESS_OUT_MS = 140;
const PRESSED_SCALE = 0.98;

// ── Component ───────────────────────────────────────
export default function SecondaryButton({ label, onPress }: SecondaryButtonProps) {
  const { width: screenWidth } = useWindowDimensions();
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);

  // fill: 0 = nothing, 1 = covers the whole button (grows from the center to both sides).
  const fill = useRef(new Animated.Value(0)).current;
  const fillOpacity = useRef(new Animated.Value(0)).current;
  const pressScale = useRef(new Animated.Value(1)).current;

  const handlePressIn = (): void => {
    fill.stopAnimation();
    fillOpacity.stopAnimation();
    fill.setValue(0);
    fillOpacity.setValue(1);
    Animated.parallel([
      Animated.timing(fill, {
        toValue: 1,
        duration: FILL_IN_MS,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(pressScale, {
        toValue: PRESSED_SCALE,
        duration: PRESS_IN_MS,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = (): void => {
    Animated.parallel([
      Animated.timing(fillOpacity, {
        toValue: 0,
        duration: FILL_OUT_MS,
        useNativeDriver: true,
      }),
      Animated.timing(pressScale, {
        toValue: 1,
        duration: PRESS_OUT_MS,
        useNativeDriver: true,
      }),
    ]).start(() => fill.setValue(0));
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole="button"
      style={styles.wrapper}
    >
      <Animated.View
        style={{
          width: scale(DESIGN_BUTTON_WIDTH),
          height: scale(DESIGN_BUTTON_HEIGHT),
          borderRadius: scale(DESIGN_BUTTON_RADIUS),
          overflow: 'hidden',
          alignItems: 'center',
          justifyContent: 'center',
          transform: [{ scale: pressScale }],
        }}
      >
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          <Animated.View
            style={{
              flex: 1,
              backgroundColor: COLOR_PRESS_FILL,
              opacity: fillOpacity,
              transform: [{ scaleX: fill }],
            }}
          />
        </View>
        <Text style={[styles.label, { fontSize: scale(DESIGN_LABEL_FONT_SIZE) }]}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'center',
  },
  label: {
    fontFamily: fontFamily.regular,
    color: colors.primary,
  },
});
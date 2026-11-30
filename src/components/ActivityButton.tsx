// ── Imports ───────────────────────────────────────
import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, useWindowDimensions } from 'react-native';

import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

// ── Types ───────────────────────────────────────
type ActivityButtonProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

// ── Constants (Figma) ───────────────────────────────────────
const DESIGN_WIDTH = 120;
const DESIGN_HEIGHT = 74;
const DESIGN_RADIUS = 29;
const DESIGN_FONT_SIZE = 16;
const BG_DEFAULT = '#DCF1FF';
const BG_SELECTED = '#0B2E4F';
const TEXT_DEFAULT = '#35607F';
const TEXT_SELECTED = '#B4DFFB';

// ── Animation ───────────────────────────────────────
const COLOR_MS = 150;
const PRESS_IN_MS = 50;
const PRESS_OUT_MS = 80;
const PRESSED_SCALE = 0.97;

// ── Component ───────────────────────────────────────
export default function ActivityButton({ label, selected, onPress }: ActivityButtonProps) {
  const { width: screenWidth } = useWindowDimensions();
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);

  // 0 = default colors, 1 = selected colors.
  const selectedProgress = useRef(new Animated.Value(selected ? 1 : 0)).current;
  const pressScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(selectedProgress, {
      toValue: selected ? 1 : 0,
      duration: COLOR_MS,
      useNativeDriver: false, // Color interpolation is not supported by the native driver.
    }).start();
  }, [selected, selectedProgress]);

  const animatePress = (toValue: number, duration: number): void => {
    Animated.timing(pressScale, { toValue, duration, useNativeDriver: true }).start();
  };

  const backgroundColor = selectedProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [BG_DEFAULT, BG_SELECTED],
  });
  const textColor = selectedProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [TEXT_DEFAULT, TEXT_SELECTED],
  });

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => animatePress(PRESSED_SCALE, PRESS_IN_MS)}
      onPressOut={() => animatePress(1, PRESS_OUT_MS)}
      accessibilityRole="button"
      accessibilityState={{ selected }}
    >
      {/* Outer node: native-driven scale only. */}
      <Animated.View style={{ transform: [{ scale: pressScale }] }}>
        {/* Inner node: JS-driven colors only. */}
        <Animated.View
          style={[
            styles.button,
            {
              width: scale(DESIGN_WIDTH),
              height: scale(DESIGN_HEIGHT),
              borderRadius: scale(DESIGN_RADIUS),
              backgroundColor,
            },
          ]}
        >
          <Animated.Text
            style={{
              fontFamily: fontFamily.regular,
              fontSize: scale(DESIGN_FONT_SIZE),
              color: textColor,
            }}
          >
            {label}
          </Animated.Text>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
// ── Imports ───────────────────────────────────────
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  TextInput,
  useWindowDimensions,
} from 'react-native';

import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

// ── Types ───────────────────────────────────────
// All size props are Figma design values; the component scales them to the screen width.
type FloatingLabelInputProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  designWidth: number;
  designHeight: number;
  designRadius: number;
  designFontSize: number;
  designFloatingFontSize: number;
  designSidePadding: number;
};

// ── Constants ───────────────────────────────────────
const COLOR_ACCENT = '#4796E7';
const COLOR_BORDER_IDLE = '#C6D1DC';
const COLOR_PLACEHOLDER = '#C6D1DC';
const COLOR_TEXT = '#35607F';
const BACKGROUND_RGB = '244, 250, 255';
const COLOR_LABEL_BACKGROUND_HIDDEN = `rgba(${BACKGROUND_RGB}, 0)`;
const COLOR_LABEL_BACKGROUND_VISIBLE = `rgba(${BACKGROUND_RGB}, 1)`;
const LINE_HEIGHT_RATIO = 1.3;
const ANIMATION_DURATION_MS = 180;
const LABEL_HORIZONTAL_PADDING = 6;
const BORDER_WIDTH = 1;
const PROGRESS_IDLE = 0;
const PROGRESS_FLOATED = 1;

// ── Helpers ───────────────────────────────────────
const toLineHeight = (fontSize: number): number => fontSize * LINE_HEIGHT_RATIO;

const interpolateProgress = <T extends number | string>(
  progress: Animated.Value,
  idleValue: T,
  floatedValue: T,
): Animated.AnimatedInterpolation<T> =>
  progress.interpolate({
    inputRange: [PROGRESS_IDLE, PROGRESS_FLOATED],
    outputRange: [idleValue, floatedValue],
  });

// ── Hooks ───────────────────────────────────────
// Animates between "label inside the box" (0) and "label on the top border" (1).
function useFloatingProgress(isFloated: boolean): Animated.Value {
  const progress = useRef(
    new Animated.Value(isFloated ? PROGRESS_FLOATED : PROGRESS_IDLE),
  ).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: isFloated ? PROGRESS_FLOATED : PROGRESS_IDLE,
      duration: ANIMATION_DURATION_MS,
      easing: Easing.out(Easing.cubic),
      // fontSize, top and colors are not supported by the native driver.
      useNativeDriver: false,
    }).start();
  }, [isFloated, progress]);

  return progress;
}

// ── Component ───────────────────────────────────────
export default function FloatingLabelInput({
  label,
  value,
  onChangeText,
  designWidth,
  designHeight,
  designRadius,
  designFontSize,
  designFloatingFontSize,
  designSidePadding,
}: FloatingLabelInputProps) {
  const { width: screenWidth } = useWindowDimensions();
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const isFloated = isFocused || value.length > 0;
  const progress = useFloatingProgress(isFloated);

  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);
  const width = scale(designWidth);
  const height = scale(designHeight);
  const radius = scale(designRadius);
  const fontSize = scale(designFontSize);
  const floatingFontSize = scale(designFloatingFontSize);
  const sidePadding = scale(designSidePadding);

  const animatedLabelStyle = useMemo(
    () => ({
      right: sidePadding,
      top: interpolateProgress(
        progress,
        height / 2 - toLineHeight(fontSize) / 2,
        -toLineHeight(floatingFontSize) / 2,
      ),
      fontSize: interpolateProgress(progress, fontSize, floatingFontSize),
      lineHeight: interpolateProgress(
        progress,
        toLineHeight(fontSize),
        toLineHeight(floatingFontSize),
      ),
      color: interpolateProgress(progress, COLOR_PLACEHOLDER, COLOR_ACCENT),
      backgroundColor: interpolateProgress(
        progress,
        COLOR_LABEL_BACKGROUND_HIDDEN,
        COLOR_LABEL_BACKGROUND_VISIBLE,
      ),
    }),
    [progress, height, fontSize, floatingFontSize, sidePadding],
  );

  const animatedBorderColor = useMemo(
    () => interpolateProgress(progress, COLOR_BORDER_IDLE, COLOR_ACCENT),
    [progress],
  );

  return (
    <Animated.View
      style={[
        styles.box,
        { width, height, borderRadius: radius, borderColor: animatedBorderColor },
      ]}
    >
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        selectionColor={COLOR_ACCENT}
        style={[styles.input, { fontSize, paddingHorizontal: sidePadding }]}
      />
      <Animated.Text
        pointerEvents="none"
        numberOfLines={1}
        style={[styles.label, animatedLabelStyle]}
      >
        {label}
      </Animated.Text>
    </Animated.View>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  box: {
    borderWidth: BORDER_WIDTH,
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    fontFamily: fontFamily.regular,
    color: COLOR_TEXT,
    textAlign: 'right',
    includeFontPadding: false,
  },
  label: {
    position: 'absolute',
    paddingHorizontal: LABEL_HORIZONTAL_PADDING,
    fontFamily: fontFamily.regular,
    includeFontPadding: false,
  },
});
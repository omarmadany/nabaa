// ── Imports ───────────────────────────────────────
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

// ── Types ───────────────────────────────────────
type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

// ── Constants ───────────────────────────────────────
const DESIGN_BUTTON_WIDTH = 318;
const DESIGN_BUTTON_HEIGHT = 70;
const DESIGN_BUTTON_RADIUS = 28;
const DESIGN_LABEL_FONT_SIZE = 20;

const DISABLED_OPACITY = 0.5;
const DEFAULT_OPACITY = 1;
const RIPPLE_COLOR = 'rgba(255, 255, 255, 0.3)';
const IOS_PRESSED_OVERLAY_COLOR = 'rgba(255, 255, 255, 0.18)';

// ── Component ───────────────────────────────────────
export default function PrimaryButton({ label, onPress, disabled = false }: PrimaryButtonProps) {
  const { width: screenWidth } = useWindowDimensions();
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);

  return (
    // The wrapper clips the ripple to the rounded corners.
    <View
      style={[
        styles.wrapper,
        {
          width: scale(DESIGN_BUTTON_WIDTH),
          height: scale(DESIGN_BUTTON_HEIGHT),
          borderRadius: scale(DESIGN_BUTTON_RADIUS),
          opacity: disabled ? DISABLED_OPACITY : DEFAULT_OPACITY,
        },
      ]}
    >
      <Pressable
        onPress={onPress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled }}
        android_ripple={{ color: RIPPLE_COLOR, borderless: false }}
        style={({ pressed }) => [
          styles.pressable,
          pressed && !disabled && styles.pressedOverlay,
        ]}
      >
        <Text
          style={[styles.label, { fontSize: scale(DESIGN_LABEL_FONT_SIZE) }]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {label}
        </Text>
      </Pressable>
    </View>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.primary,
    alignSelf: 'center',
    maxWidth: '100%',
    overflow: 'hidden',
  },
  pressable: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressedOverlay: {
    backgroundColor: IOS_PRESSED_OVERLAY_COLOR,
  },
  label: {
    fontFamily: fontFamily.regular,
    color: colors.surface,
  },
});
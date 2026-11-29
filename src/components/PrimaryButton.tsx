// ── Imports ───────────────────────────────────────
import { Pressable, StyleSheet, Text, useWindowDimensions } from 'react-native';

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

const PRESSED_OPACITY = 0.85;
const DISABLED_OPACITY = 0.5;

// ── Component ───────────────────────────────────────
export default function PrimaryButton({ label, onPress, disabled = false }: PrimaryButtonProps) {
  const { width: screenWidth } = useWindowDimensions();
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.button,
        {
          width: scale(DESIGN_BUTTON_WIDTH),
          height: scale(DESIGN_BUTTON_HEIGHT),
          borderRadius: scale(DESIGN_BUTTON_RADIUS),
          opacity: disabled ? DISABLED_OPACITY : pressed ? PRESSED_OPACITY : 1,
        },
      ]}
    >
      <Text style={[styles.label, { fontSize: scale(DESIGN_LABEL_FONT_SIZE) }]}>{label}</Text>
    </Pressable>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  label: {
    fontFamily: fontFamily.regular,
    color: colors.surface,
  },
});
// ── Imports ───────────────────────────────────────
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

// ── Types ───────────────────────────────────────
type StepHeaderProps = {
  title: string;
  subtitle: string;
};

// ── Constants ───────────────────────────────────────
const DESIGN_TITLE_FONT_SIZE = 24;
const DESIGN_SUBTITLE_FONT_SIZE = 15;
const DESIGN_TITLE_SUBTITLE_GAP = 9;
const DESIGN_HORIZONTAL_PADDING = 24;

// ── Component ───────────────────────────────────────
export default function StepHeader({ title, subtitle }: StepHeaderProps) {
  const { width: screenWidth } = useWindowDimensions();
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);

  return (
    <View style={{ paddingHorizontal: scale(DESIGN_HORIZONTAL_PADDING) }}>
      <Text style={[styles.title, { fontSize: scale(DESIGN_TITLE_FONT_SIZE) }]}>{title}</Text>
      <Text
        style={[
          styles.subtitle,
          {
            fontSize: scale(DESIGN_SUBTITLE_FONT_SIZE),
            marginTop: scale(DESIGN_TITLE_SUBTITLE_GAP),
          },
        ]}
      >
        {subtitle}
      </Text>
    </View>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  title: {
    fontFamily: fontFamily.regular,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
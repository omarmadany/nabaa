// ── Imports ───────────────────────────────────────
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

// ── Types ───────────────────────────────────────
type StepHeaderProps = {
  title: string;
  subtitle: string;
  align?: 'center' | 'left';
  subtitleGap?: number;
};

// ── Constants ───────────────────────────────────────
const DESIGN_TITLE_FONT_SIZE = 24;
const DESIGN_SUBTITLE_FONT_SIZE = 15;
const DESIGN_SUBTITLE_LINE_HEIGHT = 18;
const DESIGN_TITLE_SUBTITLE_GAP = 9;
const DESIGN_HORIZONTAL_PADDING = 24;
// Figma (body metrics screen): text block starts at X=69, subtitle is 314 wide.
const DESIGN_LEFT_ALIGNED_PADDING = 69;
const DESIGN_LEFT_ALIGNED_SUBTITLE_WIDTH = 314;

// ── Component ───────────────────────────────────────
export default function StepHeader({
  title,
  subtitle,
  align = 'center',
  subtitleGap = DESIGN_TITLE_SUBTITLE_GAP,
}: StepHeaderProps) {
  const { width: screenWidth } = useWindowDimensions();
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);
  const isLeft = align === 'left';

  return (
    <View
      style={
        isLeft
          ? { paddingLeft: scale(DESIGN_LEFT_ALIGNED_PADDING) }
          : { paddingHorizontal: scale(DESIGN_HORIZONTAL_PADDING) }
      }
    >
      <Text style={[styles.title, { fontSize: scale(DESIGN_TITLE_FONT_SIZE), textAlign: align }]}>
        {title}
      </Text>
      <Text
        style={[
          styles.subtitle,
          {
            fontSize: scale(DESIGN_SUBTITLE_FONT_SIZE),
            lineHeight: scale(DESIGN_SUBTITLE_LINE_HEIGHT),
            marginTop: scale(subtitleGap),
            textAlign: align,
            ...(isLeft && { width: scale(DESIGN_LEFT_ALIGNED_SUBTITLE_WIDTH) }),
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
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    color: colors.textMuted,
  },
});
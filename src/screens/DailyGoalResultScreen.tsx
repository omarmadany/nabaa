// ── Imports ───────────────────────────────────────
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import PrimaryButton from '../components/PrimaryButton';
import type { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

// ── Types ───────────────────────────────────────
type DailyGoalResultProps = NativeStackScreenProps<RootStackParamList, 'DailyGoalResult'>;

// ── Constants ───────────────────────────────────────
const SCREEN_TITLE = 'Your daily goal';
const UNIT_LABEL = 'L ';
const NEXT_BUTTON_LABEL = 'Next';
const ML_PER_LITER = 1000;

// Figma values, measured on the 440 x 956 frame.
const DESIGN_TITLE_BELOW_STATUS_BAR = 117;
const DESIGN_TITLE_FONT_SIZE = 36;
const DESIGN_GOAL_FONT_SIZE = 96;
const DESIGN_BUTTON_BOTTOM_GAP = 82;

const COLOR_TEXT = '#4B535B';

// ── Helpers ───────────────────────────────────────
const formatLiters = (goalMl: number): string => (goalMl / ML_PER_LITER).toFixed(1);

// ── Component ───────────────────────────────────────
export default function DailyGoalResultScreen({ route }: DailyGoalResultProps) {
  const { goalMl } = route.params;
  const { width: screenWidth } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const scaleByWidth = (designValue: number): number =>
    scaleToWidth(designValue, screenWidth);

  const bottomPadding = insets.bottom + scaleByWidth(DESIGN_BUTTON_BOTTOM_GAP);
  const titleMarginTop = insets.top + scaleByWidth(DESIGN_TITLE_BELOW_STATUS_BAR);

  return (
    <View style={styles.container}>
      {/* Centered vertically to match Figma frame (Y 436 + 84 / 2 = 478 = 956 / 2). */}
      <View pointerEvents="none" style={styles.goalLayer}>
        <Text style={[styles.baseText, styles.goalText, { fontSize: scaleByWidth(DESIGN_GOAL_FONT_SIZE) }]}>
          <Text style={[styles.baseText, styles.unit]}>{UNIT_LABEL}</Text>
          {/* Trailing space from Figma nudges glyphs slightly left of center. */}
          <Text style={[styles.baseText, styles.value]}>{`${formatLiters(goalMl)} `}</Text>
        </Text>
      </View>

      <View style={styles.content}>
        <Text
          style={[
            styles.baseText,
            styles.title,
            {
              marginTop: titleMarginTop,
              fontSize: scaleByWidth(DESIGN_TITLE_FONT_SIZE),
            },
          ]}
        >
          {SCREEN_TITLE}
        </Text>
      </View>

      <View style={{ paddingBottom: bottomPadding }}>
        <PrimaryButton label={NEXT_BUTTON_LABEL} onPress={() => {}} />
      </View>
    </View>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  goalLayer: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  baseText: {
    fontFamily: fontFamily.medium,
    includeFontPadding: false,
  },
  title: {
    color: COLOR_TEXT,
    textAlign: 'center',
  },
  goalText: {
    // inherits fontFamily and includeFontPadding from baseText
  },
  unit: {
    color: COLOR_TEXT,
  },
  value: {
    color: colors.primary,
  },
});
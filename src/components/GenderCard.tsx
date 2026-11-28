// ── Imports ───────────────────────────────────────
import { useEffect, useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';

import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';
import GenderIcon, { Gender } from './GenderIcon';

// ── Types ─────────────────────────────────────────
type GenderCardProps = {
  gender: Gender;
  label: string;
  isSelected: boolean;
  onPress: (gender: Gender) => void;
};

// ── Constants ─────────────────────────────────────
const DESIGN_CARD_WIDTH = 184;
const DESIGN_CARD_HEIGHT = 389;
const DESIGN_CARD_RADIUS = 31;
const DESIGN_TOP_TO_LABEL = 57;
const DESIGN_LABEL_FONT_SIZE = 32;
const DESIGN_LABEL_HEIGHT = 38;
const DESIGN_LABEL_TO_ICON = 47;
const DESIGN_ICON_HEIGHT = 205;

const ANIMATION_DURATION_MS = 250;
const PROGRESS_UNSELECTED = 0;
const PROGRESS_SELECTED = 1;

// ── Component ─────────────────────────────────────
export default function GenderCard({
  gender,
  label,
  isSelected,
  onPress,
}: GenderCardProps) {
  const { width: screenWidth } = useWindowDimensions();
  const scale = (designValue: number): number =>
    scaleToWidth(designValue, screenWidth);

  const progress = useRef(
    new Animated.Value(
      isSelected ? PROGRESS_SELECTED : PROGRESS_UNSELECTED,
    ),
  ).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: isSelected ? PROGRESS_SELECTED : PROGRESS_UNSELECTED,
      duration: ANIMATION_DURATION_MS,
      // Color interpolation is not supported by the native driver.
      useNativeDriver: false,
    }).start();
  }, [isSelected, progress]);

  const inputRange = [PROGRESS_UNSELECTED, PROGRESS_SELECTED];

  const backgroundColor = progress.interpolate({
    inputRange,
    outputRange: [colors.cardLight, colors.navy],
  });

  const labelColor = progress.interpolate({
    inputRange,
    outputRange: [colors.slate, colors.primaryLight],
  });

  // Two stacked icons cross-fade.
  const unselectedIconOpacity = progress.interpolate({
    inputRange,
    outputRange: [1, 0],
  });

  const selectedIconOpacity = progress.interpolate({
    inputRange,
    outputRange: [0, 1],
  });

  const iconHeight = scale(DESIGN_ICON_HEIGHT);

  return (
    <Pressable
      onPress={() => onPress(gender)}
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
    >
      <Animated.View
        style={[
          styles.card,
          {
            width: scale(DESIGN_CARD_WIDTH),
            height: scale(DESIGN_CARD_HEIGHT),
            borderRadius: scale(DESIGN_CARD_RADIUS),
            paddingTop: scale(DESIGN_TOP_TO_LABEL),
            backgroundColor,
          },
        ]}
      >
        <Animated.Text
          style={[
            styles.label,
            {
              fontSize: scale(DESIGN_LABEL_FONT_SIZE),
              lineHeight: scale(DESIGN_LABEL_HEIGHT),
              marginBottom: scale(DESIGN_LABEL_TO_ICON),
              color: labelColor,
            },
          ]}
        >
          {label}
        </Animated.Text>

        {/* ── Gender Icon ─────────────────────────── */}
        <View
          style={{
            width: '100%',
            height: iconHeight,
            alignItems: 'center',
          }}
        >
          <Animated.View
            style={[
              styles.icon,
              { opacity: unselectedIconOpacity },
            ]}
          >
            <GenderIcon
              gender={gender}
              color={colors.slate}
              height={iconHeight}
            />
          </Animated.View>

          <Animated.View
            style={[
              styles.icon,
              { opacity: selectedIconOpacity },
            ]}
          >
            <GenderIcon
              gender={gender}
              color={colors.primaryLight}
              height={iconHeight}
            />
          </Animated.View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

// ── Styles ────────────────────────────────────────
const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
  },

  label: {
    fontFamily: fontFamily.regular,
  },

  icon: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
  },
});
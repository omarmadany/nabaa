// ── Imports ───────────────────────────────────────
import { useEffect, useRef } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

// ── Constants ───────────────────────────────────────
const CARD_WIDTH = 369;
const CARD_HEIGHT = 368;
const CARD_RADIUS = 19;
const CARD_TOP_MARGIN = 93;
const CARD_PADDING = 24;

const ENTRANCE_DURATION_MS = 600;
const ENTRANCE_SLIDE_DISTANCE = 24;

const DAILY_GOAL_CONTAINER_LEFT = 30;
const DAILY_GOAL_CONTAINER_TOP = 95;
const DAILY_GOAL_CONTAINER_WIDTH = 190;

const DAILY_GOAL_FONT_SIZE = 20;
const DAILY_GOAL_TEXT = 'Daily Goal';

const DAILY_GOAL_VALUE_FONT_SIZE = 36;

const STAT_BOX_WIDTH = 91;
const STAT_BOX_HEIGHT = 83;
const STAT_BOX_RADIUS = 19;
const STAT_BOX_TOP = 214;
const STAT_BOX_PADDING_TOP = 8;
const REMAINING_STAT_BOX_LEFT = 30;
const CONSUMED_STAT_BOX_LEFT = 129;

const STAT_LABEL_FONT_SIZE = 13;
const REMAINING_LABEL_TEXT = 'Remaining';
const CONSUMED_LABEL_TEXT = 'Consumed';

const DEFAULT_GOAL_ML = 1900;

// ── Types ───────────────────────────────────────
type ScaleFn = (value: number) => number;

type GoalCardProps = {
  goalMl?: number;
};

type StatBoxProps = {
  label: string;
  left: number;
  scale: ScaleFn;
};

// ── Subcomponents ───────────────────────────────────────
function StatBox({ label, left, scale }: StatBoxProps) {
  return (
    <View
      style={[
        styles.statBox,
        {
          width: scale(STAT_BOX_WIDTH),
          height: scale(STAT_BOX_HEIGHT),
          borderRadius: scale(STAT_BOX_RADIUS),
          top: scale(STAT_BOX_TOP),
          paddingTop: scale(STAT_BOX_PADDING_TOP),
          left: scale(left),
        },
      ]}
    >
      <Text
        style={[styles.statLabel, { fontSize: scale(STAT_LABEL_FONT_SIZE) }]}
      >
        {label}
      </Text>
    </View>
  );
}

// ── Component ───────────────────────────────────────
export default function GoalCard({ goalMl = DEFAULT_GOAL_ML }: GoalCardProps) {
  const { width } = useWindowDimensions();
  const scale: ScaleFn = (value) => scaleToWidth(value, width);
  const entranceProgress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(entranceProgress, {
      toValue: 1,
      duration: ENTRANCE_DURATION_MS,
      useNativeDriver: true,
    }).start();
  }, [entranceProgress]);

  const translateY = entranceProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [ENTRANCE_SLIDE_DISTANCE, 0],
  });

  return (
    <Animated.View
      style={[
        styles.card,
        {
          width: scale(CARD_WIDTH),
          height: scale(CARD_HEIGHT),
          borderRadius: scale(CARD_RADIUS),
          marginTop: scale(CARD_TOP_MARGIN),
          padding: scale(CARD_PADDING),
          opacity: entranceProgress,
          transform: [{ translateY }],
        },
      ]}
    >
      <View
        style={[
          styles.dailyGoalContainer,
          {
            left: scale(DAILY_GOAL_CONTAINER_LEFT),
            top: scale(DAILY_GOAL_CONTAINER_TOP),
            width: scale(DAILY_GOAL_CONTAINER_WIDTH),
          },
        ]}
      >
        <Text
          style={[
            styles.dailyGoal,
            { fontSize: scale(DAILY_GOAL_FONT_SIZE) },
          ]}
        >
          {DAILY_GOAL_TEXT}
        </Text>

        <Text
          style={[
            styles.dailyGoalValue,
            { fontSize: scale(DAILY_GOAL_VALUE_FONT_SIZE) },
          ]}
        >
          {goalMl / 1000}L
        </Text>
      </View>

      <StatBox
        label={REMAINING_LABEL_TEXT}
        left={REMAINING_STAT_BOX_LEFT}
        scale={scale}
      />
      <StatBox
        label={CONSUMED_LABEL_TEXT}
        left={CONSUMED_STAT_BOX_LEFT}
        scale={scale}
      />
    </Animated.View>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  card: {
    alignSelf: 'center',
    backgroundColor: colors.surface,
  },
  dailyGoalContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  dailyGoal: {
    fontFamily: fontFamily.regular,
    color: colors.textAccent,
  },
  dailyGoalValue: {
    fontFamily: fontFamily.bold,
    color: colors.primary,
  },
  statBox: {
    position: 'absolute',
    backgroundColor: colors.statBox,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  statLabel: {
    fontFamily: fontFamily.regular,
    color: colors.textAccent,
    textAlign: 'center',
  },
});
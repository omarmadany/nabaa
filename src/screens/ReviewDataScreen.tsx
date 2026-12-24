// ── Imports ───────────────────────────────────────
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

import { calculateDailyGoalMl, type State } from '../logic/dailyWaterGoal';
import type { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

// ── Types ───────────────────────────────────────
type StepState = 'waiting' | 'loading' | 'done';
type ReviewDataRouteProp = RouteProp<RootStackParamList, 'ReviewData'>;
type ReviewDataNavigationProp = NativeStackNavigationProp<RootStackParamList>;

// ── Content ───────────────────────────────────────
const SCREEN_TITLE = 'Daily Goal Calculation';
const SCREEN_SUBTITLE =
  "We're calculating your daily water goal based on your personal information.";
const STEP_LABELS: readonly string[] = [
  'Data is being analyzed',
  'Calculating the daily goal',
  'Features are being added',
  'Done',
];

// ── Timing ───────────────────────────────────────
const STEP_DURATION_MS = 1000;
const RING_DURATION_MS = 900;
const FADE_MS = 300;
const FINISH_DELAY_MS = 800;

// ── Design Tokens ───────────────────────────────────────
const DESIGN_TITLE_TOP = 148;
const DESIGN_TITLE_FONT_SIZE = 24;
const DESIGN_SUBTITLE_TOP_GAP = 14;
const DESIGN_SUBTITLE_FONT_SIZE = 13;
const DESIGN_SUBTITLE_HORIZONTAL_MARGIN = 60;
const DESIGN_ROWS_TOP_GAP = 80;
const DESIGN_ROW_PITCH = 36;
const DESIGN_BADGE_SIZE = 26;
const DESIGN_LABEL_FONT_SIZE = 13;
const DESIGN_LABEL_TO_BADGE_GAP = 16;
const DESIGN_RIGHT_MARGIN = 44;

// ── Palette ───────────────────────────────────────
const COLOR_TITLE = '#4B535D';
const COLOR_SUBTITLE = '#587A94';
const COLOR_LABEL = '#4B535D';
const COLOR_BADGE = '#4796E7';
const COLOR_CHECK = '#FFFFFF';
const COLOR_RING_TRACK = 'rgba(71, 150, 231, 0.19)';

// ── Domain ───────────────────────────────────────
function resolveMaternalState(pregnant: boolean, breastfeeding: boolean): State {
  if (breastfeeding) return 'breastfeeding';
  if (pregnant) return 'pregnant';
  return 'none';
}

function resolveStepState(index: number, activeIndex: number): StepState {
  if (index < activeIndex) return 'done';
  if (index === activeIndex) return 'loading';
  return 'waiting';
}

function logDailyGoal(goalMl: number): void {
  console.log('goal ml:', goalMl);
}

// ── Step Sequence Hook ───────────────────────────────────────
function useStepSequence(stepCount: number, onComplete: () => void): number {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  // Keep the latest callback in a ref so the timer effect doesn't reset
  // every time the caller re-creates `onComplete`.
  const onCompleteRef = useRef<() => void>(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (activeIndex < stepCount) {
      const stepTimer = setTimeout(
        () => setActiveIndex((index) => index + 1),
        STEP_DURATION_MS,
      );
      return () => clearTimeout(stepTimer);
    }

    const finishTimer = setTimeout(() => onCompleteRef.current(), FINISH_DELAY_MS);
    return () => clearTimeout(finishTimer);
  }, [activeIndex, stepCount]);

  return activeIndex;
}

// ── Animated SVG primitives ───────────────────────────────────────
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// ── Step Row ───────────────────────────────────────
type StepRowProps = {
  label: string;
  state: StepState;
  size: number;
  fontSize: number;
  gap: number;
};

function StepRow({ label, state, size, fontSize, gap }: StepRowProps) {
  const labelOpacity = useRef(new Animated.Value(0)).current;
  const ringProgress = useRef(new Animated.Value(0)).current;
  const checkOpacity = useRef(new Animated.Value(0)).current;

  const radius = size / 2 - 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = ringProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  useEffect(() => {
    if (state === 'waiting') return;

    Animated.timing(labelOpacity, {
      toValue: 1,
      duration: FADE_MS,
      useNativeDriver: true,
    }).start();

    if (state === 'loading') {
      Animated.timing(ringProgress, {
        toValue: 1,
        duration: RING_DURATION_MS,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: false,
      }).start();
      return;
    }

    Animated.timing(checkOpacity, {
      toValue: 1,
      duration: FADE_MS,
      useNativeDriver: true,
    }).start();
  }, [state, labelOpacity, ringProgress, checkOpacity]);

  const labelStyle = useMemo(
    () => [styles.label, { fontSize, marginRight: gap, opacity: labelOpacity }],
    [fontSize, gap, labelOpacity],
  );

  const badgeStyle = useMemo(
    () => [
      StyleSheet.absoluteFill,
      styles.checkBadge,
      { backgroundColor: COLOR_BADGE, borderRadius: size / 2, opacity: checkOpacity },
    ],
    [size, checkOpacity],
  );

  return (
    <View style={styles.row}>
      <Animated.Text style={labelStyle}>{label}</Animated.Text>

      <View style={{ width: size, height: size }}>
        <Svg width={size} height={size}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={COLOR_RING_TRACK}
            strokeWidth={2}
            fill="none"
          />
          <AnimatedCircle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={COLOR_BADGE}
            strokeWidth={2}
            fill="none"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            rotation={-90}
            origin={`${size / 2}, ${size / 2}`}
          />
        </Svg>

        <Animated.View style={badgeStyle}>
          <Svg width={size * 0.5} height={size * 0.5} viewBox="0 0 12 12">
            <Path
              d="M2 6.5 L5 9 L10 3"
              stroke={COLOR_CHECK}
              strokeWidth={1.6}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Animated.View>
      </View>
    </View>
  );
}

// ── Screen ───────────────────────────────────────
export default function ReviewDataScreen() {
  const { width: screenWidth } = useWindowDimensions();
  const navigation = useNavigation<ReviewDataNavigationProp>();
  const { gender, age, pregnant, breastfeeding } =
    useRoute<ReviewDataRouteProp>().params;

  const scale = useCallback(
    (designValue: number): number => scaleToWidth(designValue, screenWidth),
    [screenWidth],
  );

  const maternalState = resolveMaternalState(pregnant, breastfeeding);
  const goalMl = useMemo(
    () => calculateDailyGoalMl(age, gender, maternalState),
    [age, gender, maternalState],
  );

  const handleSequenceComplete = useCallback(() => {
    logDailyGoal(goalMl);
    // replace (not navigate) so Back never returns to the calculation animation.
    navigation.replace('DailyGoalResult', { goalMl });
  }, [navigation, goalMl]);

  const activeIndex = useStepSequence(STEP_LABELS.length, handleSequenceComplete);

  const titleStyle = useMemo(
    () => [
      styles.title,
      { marginTop: scale(DESIGN_TITLE_TOP), fontSize: scale(DESIGN_TITLE_FONT_SIZE) },
    ],
    [scale],
  );

  const subtitleStyle = useMemo(
    () => [
      styles.subtitle,
      {
        marginTop: scale(DESIGN_SUBTITLE_TOP_GAP),
        marginHorizontal: scale(DESIGN_SUBTITLE_HORIZONTAL_MARGIN),
        fontSize: scale(DESIGN_SUBTITLE_FONT_SIZE),
      },
    ],
    [scale],
  );

  const stepsStyle = useMemo(
    () => [
      styles.steps,
      {
        marginTop: scale(DESIGN_ROWS_TOP_GAP),
        paddingRight: scale(DESIGN_RIGHT_MARGIN),
        gap: scale(DESIGN_ROW_PITCH - DESIGN_BADGE_SIZE),
      },
    ],
    [scale],
  );

  const badgeSize = scale(DESIGN_BADGE_SIZE);
  const labelFontSize = scale(DESIGN_LABEL_FONT_SIZE);
  const labelGap = scale(DESIGN_LABEL_TO_BADGE_GAP);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={titleStyle}>{SCREEN_TITLE}</Text>
      <Text style={subtitleStyle}>{SCREEN_SUBTITLE}</Text>

      <View style={stepsStyle}>
        {STEP_LABELS.map((label, index) => (
          <StepRow
            key={label}
            label={label}
            state={resolveStepState(index, activeIndex)}
            size={badgeSize}
            fontSize={labelFontSize}
            gap={labelGap}
          />
        ))}
      </View>
    </SafeAreaView>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  title: {
    fontFamily: fontFamily.medium,
    color: COLOR_TITLE,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    color: COLOR_SUBTITLE,
    textAlign: 'center',
  },
  steps: {
    // Rows are right-aligned so the badges share a single vertical axis.
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  label: {
    fontFamily: fontFamily.regular,
    color: COLOR_LABEL,
  },
  checkBadge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
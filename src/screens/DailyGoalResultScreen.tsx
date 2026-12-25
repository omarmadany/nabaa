// ── Imports ───────────────────────────────────────
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
  useWindowDimensions,
} from 'react-native';

import PrimaryButton from '../components/PrimaryButton';
import type { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

// ── Types ───────────────────────────────────────
type DailyGoalResultScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'DailyGoalResult'
>;

// ── Constants ───────────────────────────────────────
const SCREEN_TITLE = 'Your daily goal';
const UNIT_LITER = 'L ';
const NEXT_BUTTON_LABEL = 'Next';
const ML_PER_LITER = 1000;

// Figma measurements, taken from the 440 x 956 frame edge. The frame
// omits safe-area insets, so this screen adds none.
const DESIGN_TITLE_TOP = 173;
const DESIGN_TITLE_FONT_SIZE = 36;
const DESIGN_GOAL_FONT_SIZE = 96;
const DESIGN_BUTTON_BOTTOM_GAP = 82;
const DESIGN_CAPSULE_WIDTH = 253;
const DESIGN_CAPSULE_HEIGHT = 149;
const DESIGN_CAPSULE_RADIUS = 41;
const DESIGN_EDIT_LIFT = 228;
const DESIGN_MESSAGE_OFFSET = 104;
const DESIGN_MESSAGE_FONT_SIZE = 16;

// Tajawal has tall vertical metrics; without an explicit lineHeight the
// glyphs get clipped at large sizes on Android.
const LINE_HEIGHT_RATIO = 1.4;

const MIN_LITERS = 0.5;
const MAX_LITERS = 8;
const RECOMMENDED_MIN_LITERS = 1;
const RECOMMENDED_MAX_LITERS = 5;

// One integer digit, optional dot, up to two fractional digits.
// Accepts "8", "0.5", "1.25", "8.". Rejects "12", "8.999", "1,5".
const INPUT_PATTERN = /^\d{0,1}(\.\d{0,2})?$/;
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const MAX_INPUT_LENGTH = 5;

const RANGE_MESSAGE = `Enter a goal between ${MIN_LITERS} and ${MAX_LITERS} liters`;
const UNUSUAL_MESSAGE = 'This is different from the recommended goal';

const COLOR_TEXT = '#4B535B';
const COLOR_CAPSULE = 'rgba(155, 170, 185, 0.19)';
const COLOR_MESSAGE = '#7C8A97';

// ── Animation ───────────────────────────────────────
const POP_FADE_DURATION_MS = 150;
const POP_SPRING_FRICTION = 5;
const PRESS_FADE_MS = 120;
const EDIT_DURATION_MS = 220;

// ── Helpers ───────────────────────────────────────
// Keeps at least one decimal: 1.90 -> "1.9", 2 -> "2.0", 2.35 -> "2.35".
function formatLiters(goalMl: number): string {
  return (goalMl / ML_PER_LITER).toFixed(2).replace(/(\.\d)0$/, '$1');
}

function normalizeDigits(text: string): string {
  return text.replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)));
}

function parseLiters(text: string): number | null {
  const normalized = text.replace(',', '.').trim();
  if (normalized === '') return null;
  const liters = Number(normalized);
  return Number.isFinite(liters) ? liters : null;
}

function isValidDraft(text: string): boolean {
  if (!INPUT_PATTERN.test(text)) return false;
  const liters = Number(text);
  return Number.isFinite(liters) && liters <= MAX_LITERS;
}

function isOutsideRange(liters: number): boolean {
  return liters < MIN_LITERS || liters > MAX_LITERS;
}

function isOutsideRecommended(goalMl: number): boolean {
  const liters = goalMl / ML_PER_LITER;
  return liters < RECOMMENDED_MIN_LITERS || liters > RECOMMENDED_MAX_LITERS;
}

function resolveMessage(goalMl: number, hasRangeError: boolean): string | null {
  if (hasRangeError) return RANGE_MESSAGE;
  if (isOutsideRecommended(goalMl)) return UNUSUAL_MESSAGE;
  return null;
}

function withLineHeight(fontSize: number): number {
  return fontSize * LINE_HEIGHT_RATIO;
}

// ── Hooks ───────────────────────────────────────
function usePopIn() {
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: POP_SPRING_FRICTION,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: POP_FADE_DURATION_MS,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scale, opacity]);

  return { scale, opacity };
}

function useTimedValue(duration: number) {
  const value = useRef(new Animated.Value(0)).current;

  const animateTo = useCallback(
    (toValue: number): void => {
      Animated.timing(value, {
        toValue,
        duration,
        useNativeDriver: true,
      }).start();
    },
    [value, duration],
  );

  return { value, animateTo };
}

function useResponsiveScale() {
  const { width: screenWidth } = useWindowDimensions();

  return useCallback(
    (designValue: number): number => scaleToWidth(designValue, screenWidth),
    [screenWidth],
  );
}

function useGoalEditor(initialGoalMl: number) {
  const [goalMl, setGoalMl] = useState(initialGoalMl);
  const [draft, setDraft] = useState(() => formatLiters(initialGoalMl));
  const [hasRangeError, setHasRangeError] = useState(false);

  const restoreDraft = useCallback(() => {
    setDraft(formatLiters(goalMl));
  }, [goalMl]);

  const commitDraft = useCallback(() => {
    const liters = parseLiters(draft);
    if (liters === null) {
      restoreDraft();
      return;
    }
    if (isOutsideRange(liters)) {
      setHasRangeError(true);
      restoreDraft();
      return;
    }
    const newGoalMl = Math.round(liters * ML_PER_LITER);
    setGoalMl(newGoalMl);
    setDraft(formatLiters(newGoalMl));
  }, [draft, restoreDraft]);

  const clearRangeError = useCallback(() => setHasRangeError(false), []);

  const changeDraft = useCallback((text: string) => {
    const normalized = normalizeDigits(text).replace(',', '.');
    if (!isValidDraft(normalized)) return;
    setDraft(normalized);
  }, []);

  return {
    goalMl,
    draft,
    hasRangeError,
    commitDraft,
    clearRangeError,
    changeDraft,
  };
}

// ── Component ───────────────────────────────────────
export default function DailyGoalResultScreen({
  route,
  navigation,
}: DailyGoalResultScreenProps) {
  const initialGoalMl = route.params.goalMl;
  const scaleByWidth = useResponsiveScale();
  const { scale, opacity } = usePopIn();
  const { value: pressOpacity, animateTo: animatePress } = useTimedValue(PRESS_FADE_MS);
  const { value: editProgress, animateTo: animateEdit } = useTimedValue(EDIT_DURATION_MS);
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const {
    goalMl,
    draft,
    hasRangeError,
    commitDraft,
    clearRangeError,
    changeDraft,
  } = useGoalEditor(initialGoalMl);

  const goalFontSize = scaleByWidth(DESIGN_GOAL_FONT_SIZE);
  const titleFontSize = scaleByWidth(DESIGN_TITLE_FONT_SIZE);

  const handleFocus = useCallback(() => {
    clearRangeError();
    animateEdit(1);
  }, [clearRangeError, animateEdit]);

  const handleBlur = useCallback(() => {
    commitDraft();
    animateEdit(0);
  }, [commitDraft, animateEdit]);

  const handleNextPress = useCallback(() => {
    Keyboard.dismiss();
    navigation.reset({ index: 0, routes: [{ name: 'Home', params: { goalMl } }] });
  }, [navigation, goalMl]);

  const liftY = editProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -scaleByWidth(DESIGN_EDIT_LIFT)],
  });
  const titleOpacity = editProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  const message = resolveMessage(goalMl, hasRangeError);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <Animated.View
          pointerEvents="box-none"
          style={[styles.goalLayer, { transform: [{ translateY: liftY }] }]}
        >
          <Animated.View
            pointerEvents="none"
            style={[
              styles.capsule,
              {
                width: scaleByWidth(DESIGN_CAPSULE_WIDTH),
                height: scaleByWidth(DESIGN_CAPSULE_HEIGHT),
                borderRadius: scaleByWidth(DESIGN_CAPSULE_RADIUS),
                opacity: pressOpacity,
              },
            ]}
          />

          <Animated.View style={{ opacity, transform: [{ scale }] }}>
            <Pressable
              onPressIn={() => animatePress(1)}
              onPressOut={() => animatePress(0)}
              onPress={() => inputRef.current?.focus()}
            >
              <Text
                style={[
                  styles.baseText,
                  styles.goalRow,
                  { fontSize: goalFontSize, lineHeight: withLineHeight(goalFontSize) },
                ]}
              >
                <Text style={styles.unit}>{UNIT_LITER}</Text>
                <Text style={styles.value}>{draft}</Text>
              </Text>

              <TextInput
                ref={inputRef}
                value={draft}
                onChangeText={changeDraft}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onSubmitEditing={Keyboard.dismiss}
                keyboardType="decimal-pad"
                returnKeyType="done"
                maxLength={MAX_INPUT_LENGTH}
                caretHidden
                style={styles.hiddenInput}
              />
            </Pressable>
          </Animated.View>

          {message !== null && (
            <Text
              style={[
                styles.baseText,
                styles.message,
                {
                  marginTop: scaleByWidth(DESIGN_MESSAGE_OFFSET),
                  fontSize: scaleByWidth(DESIGN_MESSAGE_FONT_SIZE),
                },
              ]}
            >
              {message}
            </Text>
          )}
        </Animated.View>

        <View style={styles.content}>
          <Animated.Text
            style={[
              styles.baseText,
              styles.title,
              {
                marginTop: scaleByWidth(DESIGN_TITLE_TOP),
                fontSize: titleFontSize,
                lineHeight: withLineHeight(titleFontSize),
                opacity: titleOpacity,
              },
            ]}
          >
            {SCREEN_TITLE}
          </Animated.Text>
        </View>

        <View style={{ paddingBottom: scaleByWidth(DESIGN_BUTTON_BOTTOM_GAP) }}>
          <PrimaryButton label={NEXT_BUTTON_LABEL} onPress={handleNextPress} />
        </View>
      </View>
    </TouchableWithoutFeedback>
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
  goalRow: {
    direction: 'ltr',
    textAlign: 'center',
  },
  capsule: {
    position: 'absolute',
    backgroundColor: COLOR_CAPSULE,
  },
  content: {
    flex: 1,
  },
  baseText: {
    fontFamily: fontFamily.medium,
  },
  title: {
    color: COLOR_TEXT,
    textAlign: 'center',
  },
  unit: {
    color: COLOR_TEXT,
  },
  value: {
    color: colors.primary,
  },
  message: {
    position: 'absolute',
    top: '50%',
    color: COLOR_MESSAGE,
    textAlign: 'center',
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
});
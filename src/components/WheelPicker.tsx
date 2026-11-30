// ── Imports ───────────────────────────────────────
import { useAudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { useCallback, useMemo, useRef } from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

// ── Types ───────────────────────────────────────
type WheelPickerProps = {
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
};

// ── Constants ───────────────────────────────────────
const VISIBLE_ROWS = 3;
const DESIGN_ROW_HEIGHT = 42;
const DESIGN_WHEEL_WIDTH = 72;
const DESIGN_FONT_SIZE = 32;
const DESIGN_HIGHLIGHT_WIDTH = 72;
const DESIGN_HIGHLIGHT_HEIGHT = 44;
const DESIGN_HIGHLIGHT_RADIUS = 32;
const HIGHLIGHT_OPACITY = 0.19;
const DESIGN_NUMBER_OFFSET_Y = 4;
const TICK_SOUND = require('../../assets/sounds/tick.wav');
const TICK_PLAYERS_COUNT = 3;

// ── Helpers ───────────────────────────────────────
// Vibrates on every number; if the device or Expo Go has no haptics module, it fails silently.
const triggerTickHaptic = (): void => {
  try {
    Promise.resolve(Haptics.selectionAsync()).catch(() => {});
  } catch {
    // Haptics unavailable: ignore.
  }
};

const clampIndex = (index: number, itemsCount: number): number =>
  Math.max(0, Math.min(itemsCount - 1, index));

// ── Component ───────────────────────────────────────
export default function WheelPicker({ min, max, value, onChange }: WheelPickerProps) {
  const { width: screenWidth } = useWindowDimensions();
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);
  const rowHeight = Math.round(scale(DESIGN_ROW_HEIGHT));
  const highlightHeight = scale(DESIGN_HIGHLIGHT_HEIGHT);
  const highlightWidth = scale(DESIGN_HIGHLIGHT_WIDTH);
  const wheelWidth = scale(DESIGN_WHEEL_WIDTH);

  const player1 = useAudioPlayer(TICK_SOUND);
  const player2 = useAudioPlayer(TICK_SOUND);
  const player3 = useAudioPlayer(TICK_SOUND);
  const playersRef = useRef([player1, player2, player3]);
  const nextPlayerRef = useRef<number>(0);

  const lastIndexRef = useRef<number>(value - min);
  const numbers = useMemo(
    () => Array.from({ length: max - min + 1 }, (_, index) => min + index),
    [min, max],
  );

  // Plays the tick on the next player in rotation so fast scrolling never cuts a sound off.
  const playTick = useCallback((): void => {
    try {
      const player = playersRef.current[nextPlayerRef.current];
      nextPlayerRef.current = (nextPlayerRef.current + 1) % TICK_PLAYERS_COUNT;
      player.seekTo(0);
      player.play();
    } catch {
      // Audio unavailable: ignore.
    }
  }, []);

  // Fires while dragging: ticks once each time a new number reaches the center.
  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>): void => {
      const index = clampIndex(
        Math.round(event.nativeEvent.contentOffset.y / rowHeight),
        numbers.length,
      );
      if (index === lastIndexRef.current) return;

      lastIndexRef.current = index;
      triggerTickHaptic();
      playTick();
    },
    [rowHeight, numbers.length, playTick],
  );

  // Fires when the wheel settles: saves the selected number.
  const handleScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>): void => {
      const index = clampIndex(
        Math.round(event.nativeEvent.contentOffset.y / rowHeight),
        numbers.length,
      );
      onChange(numbers[index]);
    },
    [rowHeight, numbers, onChange],
  );

  return (
    <View style={{ width: wheelWidth, height: rowHeight * VISIBLE_ROWS }}>
      <View
        pointerEvents="none"
        style={[
          styles.highlight,
          {
            top: rowHeight + (rowHeight - highlightHeight) / 2,
            left: (wheelWidth - highlightWidth) / 2,
            width: highlightWidth,
            height: highlightHeight,
            borderRadius: scale(DESIGN_HIGHLIGHT_RADIUS),
          },
        ]}
      />
      <FlatList
        data={numbers}
        keyExtractor={(item) => String(item)}
        showsVerticalScrollIndicator={false}
        snapToInterval={rowHeight}
        decelerationRate="fast"
        scrollEventThrottle={16}
        onScroll={handleScroll}
        onMomentumScrollEnd={handleScrollEnd}
        onScrollEndDrag={handleScrollEnd}
        initialScrollIndex={value - min}
        getItemLayout={(_, index) => ({
          length: rowHeight,
          offset: rowHeight * index,
          index,
        })}
        contentContainerStyle={{ paddingVertical: rowHeight }}
        renderItem={({ item }) => (
          <View style={{ height: rowHeight }}>
            <Text
              style={[
                styles.number,
                                {
                  fontSize: scale(DESIGN_FONT_SIZE),
                  lineHeight: rowHeight,
                  color: item === value ? colors.primary : colors.primaryLight,
                  transform: [{ translateY: scale(DESIGN_NUMBER_OFFSET_Y) }],
                },
              ]}
            >
              {item}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  highlight: {
    position: 'absolute',
    backgroundColor: colors.primary,
    opacity: HIGHLIGHT_OPACITY,
  },
    number: {
    fontFamily: fontFamily.regular,
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
});
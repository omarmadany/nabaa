import { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

type SecondaryButtonProps = {
  label: string;
  onPress: () => void;
};

const DESIGN_BUTTON_WIDTH = 195;
const DESIGN_BUTTON_HEIGHT = 44;
const DESIGN_BUTTON_RADIUS = 32;
const DESIGN_LABEL_FONT_SIZE = 20;
const FILL_OPACITY = 0.19;
const FILL_IN_MS = 180;
const FILL_OUT_MS = 120;

export default function SecondaryButton({ label, onPress }: SecondaryButtonProps) {
  const { width: screenWidth } = useWindowDimensions();
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);
  const width = scale(DESIGN_BUTTON_WIDTH);
  const progress = useRef(new Animated.Value(0)).current;

  const animateTo = (toValue: number, duration: number): void => {
    Animated.timing(progress, { toValue, duration, useNativeDriver: true }).start();
  };

  // Slides the fill in from the left edge: starts fully off-screen left, ends covering the button.
  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-width, 0],
  });

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => animateTo(1, FILL_IN_MS)}
      onPressOut={() => animateTo(0, FILL_OUT_MS)}
      accessibilityRole="button"
      style={{
        width,
        height: scale(DESIGN_BUTTON_HEIGHT),
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: scale(DESIGN_BUTTON_RADIUS),
        overflow: 'hidden',
      }}
    >
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Animated.View
          style={{
            flex: 1,
            backgroundColor: colors.primary,
            opacity: FILL_OPACITY,
            transform: [{ translateX }],
          }}
        />
      </View>
      <Text style={[styles.label, { fontSize: scale(DESIGN_LABEL_FONT_SIZE) }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: fontFamily.regular,
    color: colors.primary,
  },
});
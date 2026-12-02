// ── Imports ───────────────────────────────────────
import { useNavigation, useRoute } from '@react-navigation/native';
import type {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomActions from '../components/BottomActions';
import FloatingLabelInput from '../components/FloatingLabelInput';
import UserIcon from '../components/UserIcon';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

// ── Types ───────────────────────────────────────
type NameNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Name'>;
type NameRouteProp = NativeStackScreenProps<RootStackParamList, 'Name'>['route'];

type ResponsiveScale = (designValue: number) => number;

type StatusButtonProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  width: number;
  height: number;
  radius: number;
  fontSize: number;
};

// ── Constants ───────────────────────────────────────
const SCREEN_TITLE = 'Your name';
const NAME_LABEL = 'Name';

// Figma design values — every consumer scales them through `createResponsiveScale`.
const DESIGN_BAR_SPACE = 52 + 6;
const DESIGN_PROGRESS_TO_TITLE_GAP = 33;
const DESIGN_TITLE_FONT_SIZE = 18;
const DESIGN_TITLE_TO_AVATAR_GAP = 35;
const DESIGN_AVATAR_SIZE = 211;
const DESIGN_AVATAR_ICON_WIDTH = 90;
const DESIGN_AVATAR_TO_INPUT_GAP = 44;
const DESIGN_INPUT_WIDTH = 302;
const DESIGN_INPUT_HEIGHT = 73;
const DESIGN_INPUT_RADIUS = 30;
const DESIGN_INPUT_FONT_SIZE = 18;
const DESIGN_INPUT_SIDE_PADDING = 24;
const DESIGN_FLOATING_LABEL_FONT_SIZE = 12;
const DESIGN_INPUT_TO_STATUS_GAP = 38;
const DESIGN_STATUS_WIDTH = 140;
const DESIGN_STATUS_HEIGHT = 81;
const DESIGN_STATUS_RADIUS = 17;
const DESIGN_STATUS_GAP = 14;
const DESIGN_STATUS_FONT_SIZE = 16;

// Cap the effective screen width so tablets/large phones don't stretch the UI.
const MAX_RENDER_WIDTH = 500;

const SLIDE_DURATION_MS = 220;

// Figma: circle = #4796E7 at 19% opacity, person = #4796E7 solid.
const COLOR_AVATAR_BG = 'rgba(71, 150, 231, 0.19)';
const COLOR_ACCENT = '#4796E7';
const COLOR_BORDER_IDLE = '#C6D1DC';
const COLOR_TITLE = '#35607F';
const COLOR_STATUS_IDLE_TEXT = '#C6D1DC';
const COLOR_STATUS_SELECTED_TEXT = '#FFFFFF';

// ── Helpers ───────────────────────────────────────
function createResponsiveScale(screenWidth: number): ResponsiveScale {
  const effectiveWidth = Math.min(screenWidth, MAX_RENDER_WIDTH);
  return (designValue: number) => scaleToWidth(designValue, effectiveWidth);
}

// ── Status Button (Pregnant / Breastfeeding) ───────────────────────────────────────
function StatusButton({
  label,
  selected,
  onPress,
  width,
  height,
  radius,
  fontSize,
}: StatusButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[
        styles.statusButton,
        {
          width,
          height,
          borderRadius: radius,
          backgroundColor: selected ? COLOR_ACCENT : 'transparent',
          borderColor: selected ? COLOR_ACCENT : COLOR_BORDER_IDLE,
        },
      ]}
    >
      <Text
        numberOfLines={1}
        style={{
          fontFamily: fontFamily.regular,
          fontSize,
          color: selected ? COLOR_STATUS_SELECTED_TEXT : COLOR_STATUS_IDLE_TEXT,
          includeFontPadding: false,
          textAlignVertical: 'center',
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

// ── Name Screen ───────────────────────────────────────
export default function NameScreen() {
  const { width: screenWidth } = useWindowDimensions();
  const scale = createResponsiveScale(screenWidth);
  const navigation = useNavigation<NameNavigationProp>();
  const { gender } = useRoute<NameRouteProp>().params;

  const [name, setName] = useState<string>('');
  // Independent toggles: both, one, or none.
  const [pregnant, setPregnant] = useState<boolean>(false);
  const [breastfeeding, setBreastfeeding] = useState<boolean>(false);

  // 0 = keyboard closed (avatar visible); 1 = keyboard open (avatar hidden).
  const keyboardProgress = useRef(new Animated.Value(0)).current;
  const isFemale = gender === 'female';

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const animateTo = (toValue: number): void => {
      Animated.timing(keyboardProgress, {
        toValue,
        duration: SLIDE_DURATION_MS,
        easing: Easing.out(Easing.cubic),
        // Height/margin animations are not supported by the native driver.
        useNativeDriver: false,
      }).start();
    };

    const showSubscription = Keyboard.addListener(showEvent, () => animateTo(1));
    const hideSubscription = Keyboard.addListener(hideEvent, () => animateTo(0));

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, [keyboardProgress]);

  const avatarMarginTop = keyboardProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [scale(DESIGN_TITLE_TO_AVATAR_GAP), 0],
  });

  const avatarHeight = keyboardProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [scale(DESIGN_AVATAR_SIZE), 0],
  });

  const avatarOpacity = keyboardProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.slideArea}>
          <Text
            numberOfLines={1}
            style={{
              marginTop: scale(DESIGN_BAR_SPACE + DESIGN_PROGRESS_TO_TITLE_GAP),
              fontFamily: fontFamily.regular,
              fontSize: scale(DESIGN_TITLE_FONT_SIZE),
              color: COLOR_TITLE,
              textAlign: 'center',
            }}
          >
            {SCREEN_TITLE}
          </Text>

          <Animated.View
            style={[
              styles.avatar,
              {
                marginTop: avatarMarginTop,
                width: scale(DESIGN_AVATAR_SIZE),
                height: avatarHeight,
                borderRadius: scale(DESIGN_AVATAR_SIZE) / 2,
                opacity: avatarOpacity,
                overflow: 'hidden',
              },
            ]}
          >
            <UserIcon width={scale(DESIGN_AVATAR_ICON_WIDTH)} />
          </Animated.View>

          <View style={{ marginTop: scale(DESIGN_AVATAR_TO_INPUT_GAP) }}>
            <FloatingLabelInput
              label={NAME_LABEL}
              value={name}
              onChangeText={setName}
              designWidth={DESIGN_INPUT_WIDTH}
              designHeight={DESIGN_INPUT_HEIGHT}
              designRadius={DESIGN_INPUT_RADIUS}
              designFontSize={DESIGN_INPUT_FONT_SIZE}
              designFloatingFontSize={DESIGN_FLOATING_LABEL_FONT_SIZE}
              designSidePadding={DESIGN_INPUT_SIDE_PADDING}
            />
          </View>

          {isFemale && (
            <View
              style={[
                styles.statusRow,
                {
                  marginTop: scale(DESIGN_INPUT_TO_STATUS_GAP),
                  gap: scale(DESIGN_STATUS_GAP),
                },
              ]}
            >
              <StatusButton
                label="Pregnant"
                selected={pregnant}
                onPress={() => setPregnant((value) => !value)}
                width={scale(DESIGN_STATUS_WIDTH)}
                height={scale(DESIGN_STATUS_HEIGHT)}
                radius={scale(DESIGN_STATUS_RADIUS)}
                fontSize={scale(DESIGN_STATUS_FONT_SIZE)}
              />
              <StatusButton
                label="Breastfeeding"
                selected={breastfeeding}
                onPress={() => setBreastfeeding((value) => !value)}
                width={scale(DESIGN_STATUS_WIDTH)}
                height={scale(DESIGN_STATUS_HEIGHT)}
                radius={scale(DESIGN_STATUS_RADIUS)}
                fontSize={scale(DESIGN_STATUS_FONT_SIZE)}
              />
            </View>
          )}
        </View>
      </TouchableWithoutFeedback>

      <BottomActions
        nextLabel="Next"
        onNext={() => Keyboard.dismiss()}
        onBack={() => navigation.goBack()}
      />
    </SafeAreaView>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  slideArea: {
    flex: 1,
    alignItems: 'center',
  },
  avatar: {
    backgroundColor: COLOR_AVATAR_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusRow: {
    flexDirection: 'row',
    // Fixed English label order (Pregnant → Breastfeeding).
    direction: 'ltr',
  },
  statusButton: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
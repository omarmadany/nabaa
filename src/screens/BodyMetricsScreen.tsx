// ── Imports ───────────────────────────────────────
import { useNavigation, useRoute } from '@react-navigation/native';
import type {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { useState } from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ActivityButton from '../components/ActivityButton';
import BottomActions from '../components/BottomActions';
import StepHeader from '../components/StepHeader';
import WheelPicker from '../components/WheelPicker';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';
import { fontFamily } from '../theme/typography';

// ── Types ───────────────────────────────────────
type BodyMetricsNavigationProp = NativeStackNavigationProp<RootStackParamList, 'BodyMetrics'>;
type BodyMetricsRouteProp = NativeStackScreenProps<RootStackParamList, 'BodyMetrics'>['route'];

// ── Constants ───────────────────────────────────────
const SCREEN_TITLE = 'Select height, weight, and age';
const SCREEN_SUBTITLE =
  'Enter your age, height in centimeters, and weight in kilograms to help us calculate your daily water intake and set a suitable goal for you.';
// Space the fixed progress bar (in RootNavigator) occupies: top gap 52 + bar height 6.
const DESIGN_BAR_SPACE = 52 + 6;
const DESIGN_PROGRESS_TO_TITLE_GAP = 33;
const DESIGN_TITLE_SUBTITLE_GAP = 0;
const DESIGN_HEADER_TO_WHEELS_GAP = 60;
// Figma: column label is Tajawal Regular 24, 24 high.
const DESIGN_LABEL_FONT_SIZE = 24;
const DESIGN_LABEL_HEIGHT = 34;
const DESIGN_LABEL_TO_WHEEL_GAP = 8;
const DESIGN_COLUMN_GAP = 40;

const WEIGHT_MIN = 30;
const WEIGHT_MAX = 200;
const DEFAULT_WEIGHT = 70;
const HEIGHT_MIN = 100;
const HEIGHT_MAX = 250;
const DEFAULT_HEIGHT = 170;
const AGE_MIN = 10;
const AGE_MAX = 100;
const DEFAULT_AGE = 25;

type ActivityLevel = 'high' | 'medium' | 'low';
const ACTIVITY_OPTIONS: { key: ActivityLevel; label: string }[] = [
  { key: 'high', label: 'High' },
  { key: 'medium', label: 'Medium' },
  { key: 'low', label: 'Low' },
];
const DEFAULT_ACTIVITY: ActivityLevel = 'low';
// Figma: side margin 27, button gap 13, label to buttons 22, label Tajawal 24.
const DESIGN_SIDE_MARGIN = 27;
const DESIGN_ACTIVITY_BUTTON_GAP = 13;
const DESIGN_ACTIVITY_LABEL_TO_BUTTONS_GAP = 22;
// ESTIMATE (not measured): wheels bottom to "Activity Level".
const DESIGN_WHEELS_TO_ACTIVITY_GAP = 122;

// ── Component ───────────────────────────────────────
export default function BodyMetricsScreen() {
  const { width: screenWidth } = useWindowDimensions();
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);
  const navigation = useNavigation<BodyMetricsNavigationProp>();
  const { gender } = useRoute<BodyMetricsRouteProp>().params;
  const [weight, setWeight] = useState<number>(DEFAULT_WEIGHT);
  const [height, setHeight] = useState<number>(DEFAULT_HEIGHT);
  const [age, setAge] = useState<number>(DEFAULT_AGE);
  const [activity, setActivity] = useState<ActivityLevel>(DEFAULT_ACTIVITY);

  const labelStyle = {
    fontFamily: fontFamily.regular,
    fontSize: scale(DESIGN_LABEL_FONT_SIZE),
    height: scale(DESIGN_LABEL_HEIGHT),
    lineHeight: scale(DESIGN_LABEL_HEIGHT),
    includeFontPadding: false,
    color: colors.primary,
    textAlign: 'center' as const,
    marginBottom: scale(DESIGN_LABEL_TO_WHEEL_GAP),
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View
          style={{ marginTop: scale(DESIGN_BAR_SPACE + DESIGN_PROGRESS_TO_TITLE_GAP) }}
        >
          <StepHeader
            title={SCREEN_TITLE}
            subtitle={SCREEN_SUBTITLE}
            align="left"
            subtitleGap={DESIGN_TITLE_SUBTITLE_GAP}
          />
        </View>
        <View
          style={[
            styles.wheelsRow,
            { marginTop: scale(DESIGN_HEADER_TO_WHEELS_GAP), gap: scale(DESIGN_COLUMN_GAP) },
          ]}
        >
          <View>
            <Text style={labelStyle}>Weight</Text>
            <WheelPicker min={WEIGHT_MIN} max={WEIGHT_MAX} value={weight} onChange={setWeight} />
          </View>
          <View>
            <Text style={labelStyle}>Height</Text>
            <WheelPicker min={HEIGHT_MIN} max={HEIGHT_MAX} value={height} onChange={setHeight} />
          </View>
          <View>
            <Text style={labelStyle}>Age</Text>
            <WheelPicker min={AGE_MIN} max={AGE_MAX} value={age} onChange={setAge} />
          </View>
        </View>
        <View
          style={{
            marginTop: scale(DESIGN_WHEELS_TO_ACTIVITY_GAP),
            paddingHorizontal: scale(DESIGN_SIDE_MARGIN),
          }}
        >
          <Text style={[labelStyle, styles.activityLabel]}>Activity Level</Text>
          <View
            style={{
              flexDirection: 'row',
              gap: scale(DESIGN_ACTIVITY_BUTTON_GAP),
              marginTop:
                scale(DESIGN_ACTIVITY_LABEL_TO_BUTTONS_GAP) - scale(DESIGN_LABEL_TO_WHEEL_GAP),
            }}
          >
            {ACTIVITY_OPTIONS.map((option) => (
              <ActivityButton
                key={option.key}
                label={option.label}
                selected={activity === option.key}
                onPress={() => setActivity(option.key)}
              />
            ))}
          </View>
        </View>
      </View>

      <BottomActions
        nextLabel="Next"
        onNext={() => navigation.navigate('Name', { gender, age })}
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
  content: {
    flex: 1,
  },
  wheelsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  activityLabel: {
    textAlign: 'right',
  },
});
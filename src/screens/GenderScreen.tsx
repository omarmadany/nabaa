// ── Imports ───────────────────────────────────────
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import GenderCard from '../components/GenderCard';
import { Gender } from '../components/GenderIcon';
import PrimaryButton from '../components/PrimaryButton';
import ProgressBar from '../components/ProgressBar';
import StepHeader from '../components/StepHeader';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { scaleToWidth } from '../theme/scale';

// ── Types ───────────────────────────────────────
type GenderNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Gender'>;

// ── Constants ───────────────────────────────────────
const TOTAL_STEPS = 3;
const CURRENT_STEP = 1;
const SCREEN_TITLE = 'Select your gender';
const SCREEN_SUBTITLE = 'We will calculate your recommended water intake';
const NEXT_BUTTON_LABEL = 'Next';
const DEFAULT_GENDER: Gender = 'female';
// Figma: progress bar at Y=108, mock status bar ends at Y=56 (12 + 44).
const DESIGN_TOP_GAP = 52;
const DESIGN_PROGRESS_TO_TITLE_GAP = 33;
// Figma: subtitle ends at Y=203, cards start at Y=283.
const DESIGN_HEADER_TO_CARDS_GAP = 80;
const DESIGN_CARDS_HORIZONTAL_PADDING = 24;
const DESIGN_CARDS_GAP = 24;
// Figma: button ends at Y=874 on a 956px frame.
const DESIGN_BUTTON_BOTTOM_GAP = 82;

// ── Component ───────────────────────────────────────
export default function GenderScreen() {
  const { width: screenWidth } = useWindowDimensions();
  const navigation = useNavigation<GenderNavigationProp>();
  const [selectedGender, setSelectedGender] = useState<Gender>(DEFAULT_GENDER);
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);

  const handleNextPress = (): void => {
    navigation.navigate('BodyMetrics');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={{ marginTop: scale(DESIGN_TOP_GAP) }}>
          <ProgressBar totalSteps={TOTAL_STEPS} currentStep={CURRENT_STEP} />
        </View>
        <View style={{ marginTop: scale(DESIGN_PROGRESS_TO_TITLE_GAP) }}>
          <StepHeader title={SCREEN_TITLE} subtitle={SCREEN_SUBTITLE} />
        </View>
        <View
          style={[
            styles.cardsRow,
            {
              marginTop: scale(DESIGN_HEADER_TO_CARDS_GAP),
              paddingHorizontal: scale(DESIGN_CARDS_HORIZONTAL_PADDING),
              gap: scale(DESIGN_CARDS_GAP),
            },
          ]}
        >
          <GenderCard
            gender="female"
            label="Female"
            isSelected={selectedGender === 'female'}
            onPress={setSelectedGender}
          />
          <GenderCard
            gender="male"
            label="Male"
            isSelected={selectedGender === 'male'}
            onPress={setSelectedGender}
          />
        </View>
      </View>

      <View style={{ paddingBottom: scale(DESIGN_BUTTON_BOTTOM_GAP) }}>
        <PrimaryButton label={NEXT_BUTTON_LABEL} onPress={handleNextPress} />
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
  content: {
    flex: 1,
  },
  cardsRow: {
    flexDirection: 'row',
    // Keeps Female on the left like the Figma design, even on an Arabic (RTL) phone.
    direction: 'ltr',
  },
});
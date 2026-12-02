// ── Imports ───────────────────────────────────────
import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { scaleToWidth } from '../theme/scale';
import PrimaryButton from './PrimaryButton';
import SecondaryButton from './SecondaryButton';

// ── Types ───────────────────────────────────────
type BottomActionsProps = {
  nextLabel: string;
  onNext: () => void;
  onBack?: () => void;
  nextDisabled?: boolean;
};

// ── Constants ───────────────────────────────────────
const DESIGN_NEXT_BOTTOM_GAP = 82;
const DESIGN_NEXT_TO_BACK_GAP = 11;
const DESIGN_BACK_HEIGHT = 51;
const BACK_LABEL = 'Back';

// ── Component ───────────────────────────────────────
export default function BottomActions({
  nextLabel,
  onNext,
  onBack,
  nextDisabled = false,
}: BottomActionsProps) {
  const { width: screenWidth } = useWindowDimensions();
  const scale = (designValue: number): number => scaleToWidth(designValue, screenWidth);

  return (
    <View style={{ paddingBottom: scale(DESIGN_NEXT_BOTTOM_GAP) }}>
      <PrimaryButton label={nextLabel} onPress={onNext} disabled={nextDisabled} />
      <View
        style={[
          styles.backSlot,
          { marginTop: scale(DESIGN_NEXT_TO_BACK_GAP), height: scale(DESIGN_BACK_HEIGHT) },
        ]}
      >
        {onBack ? <SecondaryButton label={BACK_LABEL} onPress={onBack} /> : null}
      </View>
    </View>
  );
}

// ── Styles ───────────────────────────────────────
const styles = StyleSheet.create({
  backSlot: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '100%',
  },
});
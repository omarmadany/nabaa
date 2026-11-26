// ── Imports ───────────────────────────────────────
import Svg, { Path } from 'react-native-svg';

import { colors } from '../theme/colors';

// ── Types ───────────────────────────────────────
type LogoIconProps = {
  width: number;
};

// ── Constants ───────────────────────────────────────
const VIEW_BOX_WIDTH = 438;
const VIEW_BOX_HEIGHT = 600;
const HIGHLIGHT_STROKE_WIDTH = 25;

const LARGE_DROP_PATH =
  'M171.286 600C265.885 600 342.572 523.313 342.572 428.714C342.572 334.115 171.286 77.4194 171.286 77.4194C171.286 77.4194 0 334.115 0 428.714C0 523.313 76.6874 600 171.286 600Z';
const SMALL_DROP_PATH =
  'M310.75 387.097C380.823 387.097 437.628 330.291 437.628 260.218C437.628 190.145 310.75 0 310.75 0C310.75 0 183.871 190.145 183.871 260.218C183.871 330.291 240.676 387.097 310.75 387.097Z';
const SMALL_DROP_HIGHLIGHT_PATH =
  'M222.581 261.29C222.581 309.393 261.575 348.387 309.677 348.387';
const LARGE_DROP_HIGHLIGHT_PATH =
  'M38.7097 435.484C38.7097 499.62 90.7025 551.613 154.839 551.613';

// ── Helpers ───────────────────────────────────────
// Height is derived from width so the logo keeps its original proportions on any screen.
const calculateHeight = (width: number): number =>
  (width * VIEW_BOX_HEIGHT) / VIEW_BOX_WIDTH;

// ── Component ───────────────────────────────────────
export default function LogoIcon({ width }: LogoIconProps) {
  return (
    <Svg
      width={width}
      height={calculateHeight(width)}
      viewBox={`0 0 ${VIEW_BOX_WIDTH} ${VIEW_BOX_HEIGHT}`}
      fill="none"
    >
      <Path d={LARGE_DROP_PATH} fill={colors.primaryLight} />
      <Path d={SMALL_DROP_PATH} fill={colors.primary} />
      <Path
        d={SMALL_DROP_HIGHLIGHT_PATH}
        stroke={colors.primaryLight}
        strokeWidth={HIGHLIGHT_STROKE_WIDTH}
        strokeLinecap="round"
      />
      <Path
        d={LARGE_DROP_HIGHLIGHT_PATH}
        stroke={colors.surface}
        strokeWidth={HIGHLIGHT_STROKE_WIDTH}
        strokeLinecap="round"
      />
    </Svg>
  );
}
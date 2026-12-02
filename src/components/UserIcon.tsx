// ── Imports ───────────────────────────────────────
import Svg, { Path } from 'react-native-svg';

// ── Types ───────────────────────────────────────
type UserIconProps = {
  width: number;
};

// ── Constants (Figma) ───────────────────────────────────────
const VIEWBOX_WIDTH = 90;
const VIEWBOX_HEIGHT = 113;
const ICON_COLOR = '#4796E7';

// ── Component ───────────────────────────────────────
export default function UserIcon({ width }: UserIconProps) {
  const height = (width * VIEWBOX_HEIGHT) / VIEWBOX_WIDTH;

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
      fill="none"
    >
      <Path
        d="M45.5 45C57.9264 45 68 34.9264 68 22.5C68 10.0736 57.9264 0 45.5 0C33.0736 0 23 10.0736 23 22.5C23 34.9264 33.0736 45 45.5 45Z"
        fill={ICON_COLOR}
      />
      <Path
        d="M90 87.5C90 101.583 90 113 45 113C0 113 0 101.583 0 87.5C0 73.4166 20.1472 62 45 62C69.8529 62 90 73.4166 90 87.5Z"
        fill={ICON_COLOR}
      />
    </Svg>
  );
}
// ── Imports ───────────────────────────────────────
import Svg, { Path } from 'react-native-svg';

// ── Types ───────────────────────────────────────
export type Gender = 'female' | 'male';

type GenderIconProps = {
  gender: Gender;
  color: string;
  height: number;
};

type IconDefinition = {
  viewBoxWidth: number;
  viewBoxHeight: number;
  paths: readonly string[];
};

// ── Constants ───────────────────────────────────────
const STROKE_WIDTH = 10;
const STROKE_MITER_LIMIT = 10;

const ICON_DEFINITIONS: Record<Gender, IconDefinition> = {
  female: {
    viewBoxWidth: 85,
    viewBoxHeight: 205,
    paths: [
      'M59.0074 22.5C59.0074 32.165 51.1724 40 41.5074 40C31.8424 40 24.0074 32.165 24.0074 22.5C24.0074 12.835 31.8424 5 41.5074 5C51.1724 5 59.0074 12.835 59.0074 22.5Z',
      'M6.00739 200H24.0074V155.642H6.00739L20.8032 75.4827C21.7071 70.5814 24.3238 66.148 28.198 62.9537C32.0722 59.7595 36.9588 58.0066 42.0074 58.0001C47.061 57.9883 51.9571 59.7346 55.8351 62.932C59.7131 66.1295 62.325 70.5734 63.2116 75.4827L78.0074 155.642H60.0074V200H78.0074',
    ],
  },
  male: {
    viewBoxWidth: 81,
    viewBoxHeight: 205,
    paths: [
      'M58 22.5C58 32.165 50.165 40 40.5 40C30.835 40 23 32.165 23 22.5C23 12.835 30.835 5 40.5 5C50.165 5 58 12.835 58 22.5Z',
      'M5.00025 200H22.7502V128.954H5.00025V75.7618C4.98793 73.4259 5.43863 71.1107 6.32629 68.9502C7.21394 66.7897 8.52092 64.8268 10.1716 63.175C11.8223 61.5232 13.7839 60.2154 15.943 59.3272C18.1021 58.4389 20.4158 57.9879 22.7502 58.0002H58.2501C62.9576 58.0002 67.4724 59.8715 70.8012 63.2025C74.1299 66.5334 76 71.0512 76 75.7618V128.954H58.2501V200H76',
    ],
  },
};

// ── Helpers ───────────────────────────────────────
// Width follows the icon's own aspect ratio so it is never stretched.
const calculateWidth = ({ viewBoxWidth, viewBoxHeight }: IconDefinition, height: number): number =>
  (height * viewBoxWidth) / viewBoxHeight;

// ── Component ───────────────────────────────────────
export default function GenderIcon({ gender, color, height }: GenderIconProps) {
  const icon = ICON_DEFINITIONS[gender];

  return (
    <Svg
      width={calculateWidth(icon, height)}
      height={height}
      viewBox={`0 0 ${icon.viewBoxWidth} ${icon.viewBoxHeight}`}
      fill="none"
    >
      {icon.paths.map((pathData) => (
        <Path
          key={pathData}
          d={pathData}
          stroke={color}
          strokeWidth={STROKE_WIDTH}
          strokeMiterlimit={STROKE_MITER_LIMIT}
        />
      ))}
    </Svg>
  );
}
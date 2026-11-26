// ── Palette ───────────────────────────────────────
export const colors = {
  primary: '#4796E7',
  primaryLight: '#B4DFFB',
  navy: '#0F2A4A',
  background: '#F3F8FF',
  surface: '#FFFFFF',
  textPrimary: '#0F2A4A',
  textMuted: '#7A8CA5',
  border: '#D6E6F7',
} as const;

// ── Types ───────────────────────────────────────
export type ColorName = keyof typeof colors;
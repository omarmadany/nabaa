// ── Palette ───────────────────────────────────────
export const colors = {
  primary: '#4796E7',
  primaryLight: '#B4DFFB',
  navy: '#0B2E4F',
  slate: '#35607F',
  background: '#F4FAFF',
  surface: '#FFFFFF',
  cardLight: '#DCF1FF',
  progressTrack: '#D3DDE6',
  textPrimary: '#0B2E4F',
  textMuted: '#5B7A94',
  homeBackground: '#F5F9FE',
} as const;

// ── Types ───────────────────────────────────────
export type ColorName = keyof typeof colors;
// ── Imports ───────────────────────────────────────
import {
  Tajawal_400Regular,
  Tajawal_500Medium,
  Tajawal_700Bold,
} from '@expo-google-fonts/tajawal';

// ── Font Assets ───────────────────────────────────────
// Register every weight here; App.tsx loads this object as-is.
export const fontAssets = {
  Tajawal_400Regular,
  Tajawal_500Medium,
  Tajawal_700Bold,
};

// ── Font Families ───────────────────────────────────────
export const fontFamily = {
  regular: 'Tajawal_400Regular',
  medium: 'Tajawal_500Medium',
  bold: 'Tajawal_700Bold',
} as const satisfies Record<string, keyof typeof fontAssets>;

// ── Types ───────────────────────────────────────
export type FontFamilyName = keyof typeof fontFamily;
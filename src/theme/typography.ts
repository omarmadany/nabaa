// ── Imports ───────────────────────────────────────
import { Tajawal_400Regular } from '@expo-google-fonts/tajawal';

// ── Font Assets ───────────────────────────────────────
// Register every weight here; App.tsx loads this object as-is.
export const fontAssets = { Tajawal_400Regular };

// ── Font Families ───────────────────────────────────────
// `satisfies` makes TypeScript reject a name that is not registered in fontAssets.
export const fontFamily = {
  regular: 'Tajawal_400Regular',
} as const satisfies Record<string, keyof typeof fontAssets>;

// ── Types ───────────────────────────────────────
export type FontFamilyName = keyof typeof fontFamily;
// ── Constants ───────────────────────────────────────
export const DESIGN_FRAME_WIDTH = 440;

// ── Helpers ───────────────────────────────────────
// Converts a Figma value (measured on the 440px-wide frame) to the current screen width.
export const scaleToWidth = (designValue: number, screenWidth: number): number =>
  (screenWidth * designValue) / DESIGN_FRAME_WIDTH;
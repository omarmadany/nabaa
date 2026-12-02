// ── Types ───────────────────────────────────────
import type { Gender } from '../components/GenderIcon';

export type RootStackParamList = {
  Splash: undefined;
  Gender: undefined;
  BodyMetrics: { gender: Gender };
  Name: { gender: Gender };
};
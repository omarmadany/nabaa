// ── Types ───────────────────────────────────────
import type { Gender } from '../components/GenderIcon';

export type RootStackParamList = {
  Splash: undefined;
  Gender: undefined;
  BodyMetrics: { gender: Gender };
  Name: { gender: Gender; age: number };
  ReviewData: {
    gender: Gender;
    age: number;
    name: string;
    pregnant: boolean;
    breastfeeding: boolean;
  };
};
// ── Imports ───────────────────────────────────────
import type { Gender } from '../components/GenderIcon';

// ── Types ───────────────────────────────────────
export type ReviewDataParams = {
  gender: Gender;
  age: number;
  name: string;
  pregnant: boolean;
  breastfeeding: boolean;
};

export type DailyGoalResultParams = {
  goalMl: number;
};

export type RootStackParamList = {
  Splash: undefined;
  Gender: undefined;
  BodyMetrics: { gender: Gender };
  Name: { gender: Gender; age: number };
  ReviewData: ReviewDataParams;
  DailyGoalResult: DailyGoalResultParams;
  Home: { goalMl: number };
};
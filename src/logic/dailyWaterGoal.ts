export type Gender = 'male' | 'female'
export type State = 'none' | 'pregnant' | 'breastfeeding'

const STATE_GOAL_ML = {
  pregnant: 2300,
  breastfeeding: 3100,
} as const

export function calculateDailyGoalMl(
  age: number,
  gender: Gender,
  state: State
): number {
  if (gender === 'female' && state !== 'none') {
    return STATE_GOAL_ML[state]
  }

  if (age < 9) return 1500

  if (age < 14) return gender === 'male' ? 1800 : 1600

  if (age < 19) return gender === 'male' ? 2600 : 1800

  return gender === 'male' ? 3000 : 2200
}
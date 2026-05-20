import { ActivityLevel, CaloriePlan, WeightLossGoal } from '@/types/nutrition';

export const activityLevels: ActivityLevel[] = [
  {
    id: 'low',
    label: 'Light',
    description: 'Desk days, short walks',
    multiplier: 1.35,
  },
  {
    id: 'moderate',
    label: 'Moderate',
    description: 'Training 2-4x / week',
    multiplier: 1.55,
  },
  {
    id: 'active',
    label: 'Active',
    description: 'Daily movement + workouts',
    multiplier: 1.75,
  },
  {
    id: 'athlete',
    label: 'Athlete',
    description: 'High output most days',
    multiplier: 1.95,
  },
];

export const weightLossGoals: WeightLossGoal[] = [
  {
    id: 'gentle',
    label: 'Gentle Cut',
    weeklyKg: 0.25,
    description: 'Slow, highly sustainable',
  },
  {
    id: 'steady',
    label: 'Steady Loss',
    weeklyKg: 0.5,
    description: 'Balanced fat-loss pace',
  },
  {
    id: 'focused',
    label: 'Focused Cut',
    weeklyKg: 0.75,
    description: 'Higher focus, still capped',
  },
];

export function calculateCaloriePlan(params: {
  age: number;
  heightMeters: number;
  weightKg: number;
  activity: ActivityLevel;
  goal: WeightLossGoal;
}): CaloriePlan {
  const heightCm = params.heightMeters * 100;
  const bmr = 10 * params.weightKg + 6.25 * heightCm - 5 * params.age - 78;
  const tdee = bmr * params.activity.multiplier;
  const goalDeficit = (params.goal.weeklyKg * 7700) / 7;
  const maxHealthyDeficit = Math.min(tdee * 0.25, 850);
  const dailyDeficit = Math.max(250, Math.min(goalDeficit, maxHealthyDeficit));
  const calorieBudget = Math.max(1200, tdee - dailyDeficit);

  return {
    ...params,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    dailyDeficit: Math.round(dailyDeficit),
    calorieBudget: Math.round(calorieBudget),
    proteinTarget: Math.round(params.weightKg * 1.8),
    carbsTarget: Math.round((calorieBudget * 0.42) / 4),
    fatsTarget: Math.round((calorieBudget * 0.28) / 9),
  };
}

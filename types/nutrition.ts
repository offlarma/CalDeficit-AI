export type ActivityLevel = {
  id: 'low' | 'moderate' | 'active' | 'athlete';
  label: string;
  description: string;
  multiplier: number;
};

export type WeightLossGoal = {
  id: 'gentle' | 'steady' | 'focused';
  label: string;
  weeklyKg: number;
  description: string;
};

export type CaloriePlan = {
  age: number;
  heightMeters: number;
  weightKg: number;
  activity: ActivityLevel;
  goal: WeightLossGoal;
  bmr: number;
  tdee: number;
  dailyDeficit: number;
  calorieBudget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatsTarget: number;
};

export type MacroSummary = {
  carbs: number;
  protein: number;
  fats: number;
};

export type FoodLog = {
  id: string;
  name: string;
  time: string;
  calories: number;
  macros: MacroSummary;
  source: 'voice' | 'photo' | 'manual';
};

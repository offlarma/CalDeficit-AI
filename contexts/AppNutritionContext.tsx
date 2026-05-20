import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';

import { weeklyCalories as demoWeeklyCalories, weeklyWeight } from '@/data/demoNutrition';
import { activityLevels, calculateCaloriePlan, weightLossGoals } from '@/services/caloriePlanner';
import { AIFoodEstimate } from '@/services/aiNutrition';
import { CaloriePlan, FoodLog, MacroSummary } from '@/types/nutrition';

type FoodLogInput = {
  name: string;
  calories: number;
  macros: MacroSummary;
};

type AppNutritionContextValue = {
  plan: CaloriePlan;
  logs: FoodLog[];
  consumedCalories: number;
  consumedMacros: MacroSummary;
  weeklyCalories: number[];
  weeklyWeight: number[];
  setPlan: (plan: CaloriePlan) => void;
  addFoodLog: (food: AIFoodEstimate, source: FoodLog['source']) => void;
  addManualFoodLog: (food: FoodLogInput) => void;
};

const defaultPlan = calculateCaloriePlan({
  age: 32,
  heightMeters: 1.78,
  weightKg: 82,
  activity: activityLevels[1],
  goal: weightLossGoals[1],
});

const AppNutritionContext = createContext<AppNutritionContextValue | null>(null);

export function AppNutritionProvider({ children }: PropsWithChildren) {
  const [plan, setPlan] = useState<CaloriePlan>(defaultPlan);
  const [logs, setLogs] = useState<FoodLog[]>([]);

  const value = useMemo<AppNutritionContextValue>(() => {
    const consumedCalories = logs.reduce((sum, log) => sum + log.calories, 0);
    const consumedMacros = logs.reduce(
      (totals, log) => ({
        carbs: totals.carbs + log.macros.carbs,
        protein: totals.protein + log.macros.protein,
        fats: totals.fats + log.macros.fats,
      }),
      { carbs: 0, protein: 0, fats: 0 },
    );
    const weeklyCalories = [...demoWeeklyCalories.slice(0, -1), consumedCalories];

    return {
      plan,
      logs,
      consumedCalories,
      consumedMacros,
      weeklyCalories,
      weeklyWeight,
      setPlan,
      addFoodLog: (food, source) => {
        setLogs((current) => [toFoodLog(food, source), ...current]);
      },
      addManualFoodLog: (food) => {
        setLogs((current) => [toFoodLog(food, 'manual'), ...current]);
      },
    };
  }, [logs, plan]);

  return <AppNutritionContext.Provider value={value}>{children}</AppNutritionContext.Provider>;
}

export function useAppNutrition() {
  const context = useContext(AppNutritionContext);

  if (!context) {
    throw new Error('useAppNutrition must be used within AppNutritionProvider');
  }

  return context;
}

function toFoodLog(food: FoodLogInput, source: FoodLog['source']): FoodLog {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    name: food.name,
    time: formatTime(new Date()),
    calories: Math.round(food.calories),
    macros: {
      carbs: Math.round(food.macros.carbs),
      protein: Math.round(food.macros.protein),
      fats: Math.round(food.macros.fats),
    },
    source,
  };
}

function formatTime(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

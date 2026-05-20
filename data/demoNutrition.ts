import { FoodLog } from '@/types/nutrition';

export const todaysFoodLogs: FoodLog[] = [
  {
    id: '1',
    name: 'Greek yogurt, berries, honey',
    time: '8:15 AM',
    calories: 315,
    macros: { carbs: 42, protein: 24, fats: 6 },
    source: 'manual',
  },
  {
    id: '2',
    name: 'Chicken quinoa bowl',
    time: '12:42 PM',
    calories: 590,
    macros: { carbs: 64, protein: 44, fats: 17 },
    source: 'photo',
  },
  {
    id: '3',
    name: 'Protein latte',
    time: '3:10 PM',
    calories: 180,
    macros: { carbs: 12, protein: 25, fats: 4 },
    source: 'voice',
  },
];

export const weeklyCalories = [1840, 1765, 1920, 1690, 1815, 1740, 1635];
export const weeklyWeight = [82.4, 82.1, 81.9, 81.8, 81.4, 81.1, 80.9];

import { FoodLog } from '@/types/nutrition';

export type AIFoodEstimate = Omit<FoodLog, 'id' | 'time' | 'source'> & {
  confidence: number;
};

export async function analyzeVoiceMeal(_audioUri: string): Promise<AIFoodEstimate> {
  // Wire this to Whisper/GPT, Gemini, or your own backend. Keep API keys off-device.
  return {
    name: 'Scrambled eggs with avocado toast',
    calories: 430,
    macros: { carbs: 31, protein: 22, fats: 25 },
    confidence: 0.86,
  };
}

export async function analyzeFoodPhoto(_imageUri: string): Promise<AIFoodEstimate> {
  // Production flow: upload image to a secure backend, then confirm before logging.
  return {
    name: 'Grilled chicken bowl',
    calories: 610,
    macros: { carbs: 58, protein: 43, fats: 19 },
    confidence: 0.82,
  };
}

import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { GlassCard } from '@/components/GlassCard';
import { MetricInput } from '@/components/MetricInput';
import { PrimaryButton } from '@/components/PrimaryButton';
import { palette, radii, spacing } from '@/constants/theme';
import { useAppNutrition } from '@/contexts/AppNutritionContext';
import {
  activityLevels,
  calculateCaloriePlan,
  weightLossGoals,
} from '@/services/caloriePlanner';

export default function OnboardingScreen() {
  const { setPlan } = useAppNutrition();
  const [age, setAge] = useState('32');
  const [height, setHeight] = useState('1.78');
  const [weight, setWeight] = useState('82');
  const [activityId, setActivityId] = useState(activityLevels[1].id);
  const [goalId, setGoalId] = useState(weightLossGoals[1].id);

  const selectedActivity = activityLevels.find((item) => item.id === activityId) ?? activityLevels[1];
  const selectedGoal = weightLossGoals.find((item) => item.id === goalId) ?? weightLossGoals[1];

  const plan = useMemo(() => {
    return calculateCaloriePlan({
      age: Number(age) || 30,
      heightMeters: Number(height) || 1.75,
      weightKg: Number(weight) || 75,
      activity: selectedActivity,
      goal: selectedGoal,
    });
  }, [activityId, age, goalId, height, selectedActivity, selectedGoal, weight]);

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInUp.duration(700)} style={styles.hero}>
          <Text style={styles.eyebrow}>NutriVibe AI</Text>
          <Text style={styles.title}>Your AI-powered calorie deficit starts here.</Text>
          <Text style={styles.subtitle}>
            Build a healthy weight-loss budget from your body metrics, daily activity, and target pace.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(120).duration(700)}>
          <GlassCard style={styles.card}>
            <Text style={styles.sectionTitle}>Body metrics</Text>
            <View style={styles.inputGrid}>
              <MetricInput
                keyboardType="number-pad"
                label="Age"
                onChangeText={setAge}
                placeholder="32"
                unit="years"
                value={age}
              />
              <MetricInput
                label="Height"
                onChangeText={setHeight}
                placeholder="1.78"
                unit="m"
                value={height}
              />
              <MetricInput
                label="Weight"
                onChangeText={setWeight}
                placeholder="82"
                unit="kg"
                value={weight}
              />
            </View>
          </GlassCard>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(220).duration(700)}>
          <GlassCard style={styles.card}>
            <Text style={styles.sectionTitle}>Daily activity</Text>
            <View style={styles.optionGrid}>
              {activityLevels.map((activity) => (
                <OptionPill
                  active={activity.id === activityId}
                  key={activity.id}
                  label={activity.label}
                  sublabel={activity.description}
                  onPress={() => setActivityId(activity.id)}
                />
              ))}
            </View>
          </GlassCard>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(320).duration(700)}>
          <GlassCard style={styles.card}>
            <Text style={styles.sectionTitle}>Weight-loss goal</Text>
            <View style={styles.optionGrid}>
              {weightLossGoals.map((goal) => (
                <OptionPill
                  active={goal.id === goalId}
                  key={goal.id}
                  label={goal.label}
                  sublabel={`${goal.weeklyKg} kg/week · ${goal.description}`}
                  onPress={() => setGoalId(goal.id)}
                />
              ))}
            </View>
          </GlassCard>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(420).duration(700)}>
          <GlassCard style={[styles.card, styles.resultCard]}>
            <Text style={styles.resultLabel}>Daily calorie budget</Text>
            <Text style={styles.resultValue}>{plan.calorieBudget.toLocaleString()}</Text>
            <Text style={styles.resultSubcopy}>
              TDEE {plan.tdee.toLocaleString()} · Healthy deficit {plan.dailyDeficit.toLocaleString()} kcal
            </Text>
            <View style={styles.macroPreview}>
              <MacroChip label="Protein" value={`${plan.proteinTarget}g`} />
              <MacroChip label="Carbs" value={`${plan.carbsTarget}g`} />
              <MacroChip label="Fats" value={`${plan.fatsTarget}g`} />
            </View>
          </GlassCard>
        </Animated.View>

        <PrimaryButton
          onPress={() => {
            setPlan(plan);
            router.replace('/(tabs)');
          }}>
          Start tracking
        </PrimaryButton>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function OptionPill({
  active,
  label,
  sublabel,
  onPress,
}: {
  active: boolean;
  label: string;
  sublabel: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.option, active && styles.optionActive]}>
      <Text style={[styles.optionLabel, active && styles.optionLabelActive]}>{label}</Text>
      <Text style={styles.optionSub}>{sublabel}</Text>
    </Pressable>
  );
}

function MacroChip({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.macroChip}>
      <Text style={styles.macroLabel}>{label}</Text>
      <Text style={styles.macroValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
  content: {
    gap: spacing.lg,
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    paddingTop: 72,
  },
  eyebrow: {
    color: palette.neon,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  hero: {
    gap: spacing.md,
  },
  inputGrid: {
    gap: spacing.md,
  },
  macroChip: {
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderRadius: radii.lg,
    flex: 1,
    gap: 4,
    padding: spacing.md,
  },
  macroLabel: {
    color: palette.muted,
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  macroPreview: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  macroValue: {
    color: palette.text,
    fontSize: 17,
    fontWeight: '900',
  },
  option: {
    backgroundColor: palette.surfaceElevated,
    borderColor: palette.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    flex: 1,
    minWidth: '47%',
    padding: spacing.md,
  },
  optionActive: {
    backgroundColor: 'rgba(183,255,57,0.12)',
    borderColor: palette.neon,
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  optionLabel: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '900',
  },
  optionLabelActive: {
    color: palette.neon,
  },
  optionSub: {
    color: palette.muted,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
    marginTop: 6,
  },
  resultCard: {
    borderColor: 'rgba(183,255,57,0.32)',
  },
  resultLabel: {
    color: palette.muted,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  resultSubcopy: {
    color: palette.muted,
    fontSize: 14,
    fontWeight: '700',
  },
  resultValue: {
    color: palette.neon,
    fontSize: 60,
    fontWeight: '900',
    letterSpacing: -2,
  },
  safe: {
    backgroundColor: palette.background,
    flex: 1,
  },
  sectionTitle: {
    color: palette.text,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  subtitle: {
    color: palette.muted,
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 25,
  },
  title: {
    color: palette.text,
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: -1.7,
    lineHeight: 46,
  },
});

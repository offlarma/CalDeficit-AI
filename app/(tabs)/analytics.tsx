import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { GlassCard } from '@/components/GlassCard';
import { WeeklyChart } from '@/components/WeeklyChart';
import { palette, spacing } from '@/constants/theme';
import { useAppNutrition } from '@/contexts/AppNutritionContext';

export default function AnalyticsScreen() {
  const { consumedCalories, plan, weeklyCalories, weeklyWeight } = useAppNutrition();
  const weeklyAverage = Math.round(
    weeklyCalories.reduce((sum, value) => sum + value, 0) / weeklyCalories.length,
  );
  const weightDelta = weeklyWeight[weeklyWeight.length - 1] - weeklyWeight[0];
  const budgetDelta = plan.calorieBudget - consumedCalories;

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Analytics</Text>
        <Text style={styles.title}>Progress with context.</Text>
        <Text style={styles.subtitle}>Weekly calories and weight trend in one glance.</Text>
      </View>

      <Animated.View entering={FadeInDown.duration(650)}>
        <GlassCard style={styles.chartCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>7-day trend</Text>
            <Text style={styles.sectionMeta}>Live preview</Text>
          </View>
          <WeeklyChart calories={weeklyCalories} weight={weeklyWeight} />
        </GlassCard>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(120).duration(650)} style={styles.statsGrid}>
        <GlassCard style={styles.statCard}>
          <Text style={styles.statLabel}>Average calories</Text>
          <Text style={styles.statValue}>{weeklyAverage}</Text>
          <Text style={styles.statHint}>kcal/day</Text>
        </GlassCard>
        <GlassCard style={styles.statCard}>
          <Text style={styles.statLabel}>Weight change</Text>
          <Text style={[styles.statValue, styles.positive]}>{weightDelta.toFixed(1)} kg</Text>
          <Text style={styles.statHint}>this week</Text>
        </GlassCard>
        <GlassCard style={styles.statCard}>
          <Text style={styles.statLabel}>Today vs budget</Text>
          <Text style={[styles.statValue, budgetDelta >= 0 ? styles.positive : styles.warning]}>
            {budgetDelta >= 0 ? '+' : ''}
            {budgetDelta}
          </Text>
          <Text style={styles.statHint}>{budgetDelta >= 0 ? 'kcal remaining' : 'kcal over budget'}</Text>
        </GlassCard>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(220).duration(650)}>
        <GlassCard style={styles.insightCard}>
          <Text style={styles.sectionTitle}>AI insight</Text>
          <Text style={styles.insight}>
            {consumedCalories > 0
              ? `You have ${Math.max(budgetDelta, 0)} kcal left today. Keep protein high and let AI logging handle the next meal.`
              : 'Start with one AI scan or manual meal today, then this panel will summarize your deficit trend.'}
          </Text>
        </GlassCard>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  chartCard: {
    gap: spacing.lg,
  },
  content: {
    backgroundColor: palette.background,
    gap: spacing.lg,
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    paddingTop: spacing.xl,
  },
  eyebrow: {
    color: palette.neon,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  header: {
    gap: spacing.sm,
  },
  insight: {
    color: palette.muted,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
  },
  insightCard: {
    gap: spacing.sm,
  },
  positive: {
    color: palette.neon,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionMeta: {
    color: palette.muted,
    fontSize: 13,
    fontWeight: '800',
  },
  sectionTitle: {
    color: palette.text,
    fontSize: 20,
    fontWeight: '900',
  },
  statCard: {
    flex: 1,
    gap: spacing.xs,
    minWidth: '30%',
  },
  statHint: {
    color: palette.muted,
    fontSize: 13,
    fontWeight: '700',
  },
  statLabel: {
    color: palette.muted,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  statValue: {
    color: palette.text,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -0.6,
  },
  subtitle: {
    color: palette.muted,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
  },
  title: {
    color: palette.text,
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -1.1,
  },
  warning: {
    color: palette.rose,
  },
});

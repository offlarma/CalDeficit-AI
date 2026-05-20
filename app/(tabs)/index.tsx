import { router } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { CalorieRing } from '@/components/CalorieRing';
import { FoodLogList } from '@/components/FoodLogList';
import { GlassCard } from '@/components/GlassCard';
import { MacroBars } from '@/components/MacroBars';
import { palette, radii, spacing } from '@/constants/theme';
import { useAppNutrition } from '@/contexts/AppNutritionContext';

export default function TabOneScreen() {
  const { consumedCalories, consumedMacros, logs, plan } = useAppNutrition();

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>Today</Text>
          <Text style={styles.title}>Stay inside the vibe.</Text>
        </View>
        <Pressable onPress={() => router.push('/manual-log')} style={styles.addButton}>
          <Plus color="#08100A" size={24} strokeWidth={3} />
        </Pressable>
      </View>

      <Animated.View entering={FadeInDown.duration(650)}>
        <GlassCard style={styles.centeredCard}>
          <CalorieRing budget={plan.calorieBudget} consumed={consumedCalories} />
        </GlassCard>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(120).duration(650)}>
        <GlassCard style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Macros</Text>
            <Text style={styles.sectionMeta}>Auto-balanced</Text>
          </View>
          <MacroBars
            consumed={consumedMacros}
            targets={{
              carbs: plan.carbsTarget,
              protein: plan.proteinTarget,
              fats: plan.fatsTarget,
            }}
          />
        </GlassCard>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(220).duration(650)}>
        <GlassCard style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Logged today</Text>
            <Text style={styles.sectionMeta}>{logs.length} items</Text>
          </View>
          {logs.length ? (
            <FoodLogList logs={logs} />
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No meals yet</Text>
              <Text style={styles.emptyCopy}>
                Use the AI Scanner or tap + to add your first meal manually.
              </Text>
            </View>
          )}
        </GlassCard>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.lg,
  },
  addButton: {
    alignItems: 'center',
    backgroundColor: palette.neon,
    borderRadius: radii.pill,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  centeredCard: {
    alignItems: 'center',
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
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    justifyContent: 'space-between',
  },
  emptyCopy: {
    color: palette.muted,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 22,
    textAlign: 'center',
  },
  emptyState: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderColor: palette.border,
    borderRadius: radii.lg,
    borderStyle: 'dashed',
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.lg,
  },
  emptyTitle: {
    color: palette.text,
    fontSize: 18,
    fontWeight: '900',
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
  title: {
    color: palette.text,
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -1.1,
  },
});

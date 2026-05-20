import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { CalorieRing } from '@/components/CalorieRing';
import { FoodLogList } from '@/components/FoodLogList';
import { GlassCard } from '@/components/GlassCard';
import { MacroBars } from '@/components/MacroBars';
import { palette, spacing } from '@/constants/theme';
import { todaysFoodLogs } from '@/data/demoNutrition';

const budget = 1780;
const consumed = todaysFoodLogs.reduce((sum, log) => sum + log.calories, 0);
const consumedMacros = todaysFoodLogs.reduce(
  (totals, log) => ({
    carbs: totals.carbs + log.macros.carbs,
    protein: totals.protein + log.macros.protein,
    fats: totals.fats + log.macros.fats,
  }),
  { carbs: 0, protein: 0, fats: 0 },
);

export default function TabOneScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Today</Text>
        <Text style={styles.title}>Stay inside the vibe.</Text>
      </View>

      <Animated.View entering={FadeInDown.duration(650)}>
        <GlassCard style={styles.centeredCard}>
          <CalorieRing budget={budget} consumed={consumed} />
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
              carbs: 187,
              protein: 148,
              fats: 55,
            }}
          />
        </GlassCard>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(220).duration(650)}>
        <GlassCard style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Logged today</Text>
            <Text style={styles.sectionMeta}>{todaysFoodLogs.length} items</Text>
          </View>
          <FoodLogList logs={todaysFoodLogs} />
        </GlassCard>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.lg,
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
    gap: spacing.sm,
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

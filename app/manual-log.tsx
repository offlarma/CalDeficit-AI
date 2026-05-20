import { router } from 'expo-router';
import { X } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { GlassCard } from '@/components/GlassCard';
import { MetricInput } from '@/components/MetricInput';
import { PrimaryButton } from '@/components/PrimaryButton';
import { palette, radii, spacing } from '@/constants/theme';
import { useAppNutrition } from '@/contexts/AppNutritionContext';

export default function ManualLogScreen() {
  const { addManualFoodLog } = useAppNutrition();
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fats, setFats] = useState('');

  const canSubmit = useMemo(() => {
    return name.trim().length > 1 && Number(calories) > 0;
  }, [calories, name]);

  function handleSave() {
    if (!canSubmit) {
      Alert.alert('Add meal details', 'Enter at least a food name and calories.');
      return;
    }

    addManualFoodLog({
      name: name.trim(),
      calories: Number(calories),
      macros: {
        protein: Number(protein) || 0,
        carbs: Number(carbs) || 0,
        fats: Number(fats) || 0,
      },
    });
    router.back();
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>Manual Log</Text>
            <Text style={styles.title}>Add food fast.</Text>
          </View>
          <Pressable onPress={() => router.back()} style={styles.closeButton}>
            <X color={palette.text} size={22} />
          </Pressable>
        </View>

        <Animated.View entering={FadeInDown.duration(650)}>
          <GlassCard style={styles.card}>
            <Text style={styles.sectionTitle}>Food details</Text>
            <View style={styles.field}>
              <Text style={styles.label}>Food name</Text>
              <TextInput
                autoFocus
                keyboardAppearance="dark"
                onChangeText={setName}
                placeholder="e.g. Salmon rice bowl"
                placeholderTextColor={palette.muted}
                style={styles.nameInput}
                value={name}
              />
            </View>
            <MetricInput
              label="Calories"
              onChangeText={setCalories}
              placeholder="520"
              unit="kcal"
              value={calories}
            />
          </GlassCard>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(120).duration(650)}>
          <GlassCard style={styles.card}>
            <Text style={styles.sectionTitle}>Macros</Text>
            <View style={styles.macroGrid}>
              <MetricInput
                label="Protein"
                onChangeText={setProtein}
                placeholder="35"
                unit="g"
                value={protein}
              />
              <MetricInput
                label="Carbs"
                onChangeText={setCarbs}
                placeholder="58"
                unit="g"
                value={carbs}
              />
              <MetricInput
                label="Fats"
                onChangeText={setFats}
                placeholder="18"
                unit="g"
                value={fats}
              />
            </View>
          </GlassCard>
        </Animated.View>

        <PrimaryButton disabled={!canSubmit} onPress={handleSave}>
          Add to today
        </PrimaryButton>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
  closeButton: {
    alignItems: 'center',
    backgroundColor: palette.surfaceElevated,
    borderColor: palette.border,
    borderRadius: radii.pill,
    borderWidth: 1,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  content: {
    gap: spacing.lg,
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    paddingTop: 72,
  },
  eyebrow: {
    color: palette.neon,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  field: {
    gap: spacing.sm,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: palette.muted,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  macroGrid: {
    gap: spacing.md,
  },
  nameInput: {
    backgroundColor: palette.surfaceElevated,
    borderColor: palette.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    color: palette.text,
    fontSize: 20,
    fontWeight: '800',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  safe: {
    backgroundColor: palette.background,
    flex: 1,
  },
  sectionTitle: {
    color: palette.text,
    fontSize: 20,
    fontWeight: '900',
  },
  title: {
    color: palette.text,
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: -1.2,
  },
});

import { DimensionValue, StyleSheet, Text, View } from 'react-native';

import { palette, radii, spacing } from '@/constants/theme';
import { MacroSummary } from '@/types/nutrition';

type MacroBarsProps = {
  consumed: MacroSummary;
  targets: MacroSummary;
};

const macroMeta = [
  { key: 'protein', label: 'Protein', color: palette.violet },
  { key: 'carbs', label: 'Carbs', color: palette.cyan },
  { key: 'fats', label: 'Fats', color: palette.amber },
] as const;

export function MacroBars({ consumed, targets }: MacroBarsProps) {
  return (
    <View style={styles.container}>
      {macroMeta.map((macro) => {
        const value = consumed[macro.key];
        const target = targets[macro.key];
        const width = `${Math.min((value / target) * 100, 100)}%` as DimensionValue;

        return (
          <View key={macro.key} style={styles.row}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>{macro.label}</Text>
              <Text style={styles.value}>
                {value}g / {target}g
              </Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { backgroundColor: macro.color, width }]} />
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  fill: {
    borderRadius: radii.pill,
    height: '100%',
  },
  label: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '800',
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  row: {
    gap: spacing.sm,
  },
  track: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radii.pill,
    height: 10,
    overflow: 'hidden',
  },
  value: {
    color: palette.muted,
    fontSize: 13,
    fontWeight: '700',
  },
});

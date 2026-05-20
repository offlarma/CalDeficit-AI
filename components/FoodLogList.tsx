import { Camera, Mic, Pencil } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { palette, radii, spacing } from '@/constants/theme';
import { FoodLog } from '@/types/nutrition';

type FoodLogListProps = {
  logs: FoodLog[];
};

const sourceIcon = {
  voice: Mic,
  photo: Camera,
  manual: Pencil,
};

export function FoodLogList({ logs }: FoodLogListProps) {
  return (
    <View style={styles.container}>
      {logs.map((log) => {
        const Icon = sourceIcon[log.source];

        return (
          <View key={log.id} style={styles.item}>
            <View style={styles.iconShell}>
              <Icon color={palette.neon} size={18} strokeWidth={2.4} />
            </View>
            <View style={styles.meta}>
              <Text style={styles.name}>{log.name}</Text>
              <Text style={styles.details}>
                {log.time} · P {log.macros.protein}g · C {log.macros.carbs}g · F {log.macros.fats}g
              </Text>
            </View>
            <Text style={styles.calories}>{log.calories}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  calories: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '900',
  },
  container: {
    gap: spacing.md,
  },
  details: {
    color: palette.muted,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  iconShell: {
    alignItems: 'center',
    backgroundColor: 'rgba(183,255,57,0.1)',
    borderRadius: radii.md,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  item: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
  },
  meta: {
    flex: 1,
  },
  name: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '800',
  },
});

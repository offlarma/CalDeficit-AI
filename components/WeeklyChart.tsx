import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Line, Polyline, Rect } from 'react-native-svg';

import { palette, spacing } from '@/constants/theme';

type WeeklyChartProps = {
  calories: number[];
  weight: number[];
};

const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function WeeklyChart({ calories, weight }: WeeklyChartProps) {
  const width = 300;
  const height = 180;
  const maxCalories = Math.max(...calories);
  const minWeight = Math.min(...weight);
  const maxWeight = Math.max(...weight);
  const pointGap = width / (weight.length - 1);

  const weightPoints = weight
    .map((value, index) => {
      const normalized = (value - minWeight) / Math.max(maxWeight - minWeight, 1);
      const x = index * pointGap;
      const y = 26 + (1 - normalized) * 92;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <View style={styles.wrapper}>
      <Svg height={height} viewBox={`0 0 ${width} ${height}`} width="100%">
        {calories.map((value, index) => {
          const barHeight = 32 + (value / maxCalories) * 70;
          const x = index * 44 + 8;
          const y = height - barHeight - 28;

          return (
            <Rect
              fill="rgba(99,230,255,0.28)"
              height={barHeight}
              key={`${value}-${index}`}
              rx={8}
              width={22}
              x={x}
              y={y}
            />
          );
        })}
        <Line stroke="rgba(255,255,255,0.08)" strokeWidth={1} x1={0} x2={width} y1={132} y2={132} />
        <Polyline fill="none" points={weightPoints} stroke={palette.neon} strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} />
        {weightPoints.split(' ').map((point) => {
          const [x, y] = point.split(',').map(Number);
          return <Circle cx={x} cy={y} fill={palette.neon} key={point} r={5} />;
        })}
      </Svg>
      <View style={styles.days}>
        {days.map((day, index) => (
          <Text key={`${day}-${index}`} style={styles.day}>
            {day}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  day: {
    color: palette.muted,
    flex: 1,
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
  },
  days: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: -spacing.md,
  },
  wrapper: {
    gap: spacing.sm,
  },
});

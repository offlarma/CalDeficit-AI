import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { palette } from '@/constants/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const SIZE = 220;
const STROKE = 18;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type CalorieRingProps = {
  consumed: number;
  budget: number;
};

export function CalorieRing({ consumed, budget }: CalorieRingProps) {
  const progress = useSharedValue(0);
  const remaining = Math.max(budget - consumed, 0);
  const percentage = Math.min(consumed / budget, 1);

  useEffect(() => {
    progress.value = withTiming(percentage, { duration: 900 });
  }, [percentage, progress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * (1 - progress.value),
  }));

  return (
    <View style={styles.wrapper}>
      <Svg height={SIZE} width={SIZE}>
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          fill="transparent"
          r={RADIUS}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={STROKE}
        />
        <AnimatedCircle
          animatedProps={animatedProps}
          cx={SIZE / 2}
          cy={SIZE / 2}
          fill="transparent"
          r={RADIUS}
          stroke={palette.neon}
          strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
          strokeLinecap="round"
          strokeWidth={STROKE}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </Svg>
      <View style={styles.content}>
        <Text style={styles.kicker}>Calories left</Text>
        <Text style={styles.value}>{remaining.toLocaleString()}</Text>
        <Text style={styles.subcopy}>{consumed.toLocaleString()} consumed</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    position: 'absolute',
  },
  kicker: {
    color: palette.muted,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  subcopy: {
    color: palette.muted,
    fontSize: 14,
    fontWeight: '600',
  },
  value: {
    color: palette.text,
    fontSize: 54,
    fontWeight: '900',
    letterSpacing: -1.8,
    marginVertical: 4,
  },
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

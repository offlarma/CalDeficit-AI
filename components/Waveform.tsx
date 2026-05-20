import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { palette, radii, spacing } from '@/constants/theme';

const bars = [22, 44, 68, 54, 82, 48, 30];

export function Waveform() {
  return (
    <View style={styles.row}>
      {bars.map((height, index) => (
        <WaveBar delay={index * 90} height={height} key={`${height}-${index}`} />
      ))}
    </View>
  );
}

function WaveBar({ delay, height }: { delay: number; height: number }) {
  const scale = useSharedValue(0.55);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 520 + delay }),
        withTiming(0.55, { duration: 520 }),
      ),
      -1,
      true,
    );
  }, [delay, scale]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scaleY: scale.value }],
  }));

  return <Animated.View style={[styles.bar, { height }, style]} />;
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: palette.neon,
    borderRadius: radii.pill,
    width: 8,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    height: 92,
    justifyContent: 'center',
  },
});

import * as Haptics from 'expo-haptics';
import { PropsWithChildren } from 'react';
import { Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';

import { palette, radii, shadows, spacing } from '@/constants/theme';

type PrimaryButtonProps = PropsWithChildren<{
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}>;

export function PrimaryButton({ children, disabled, onPress, style }: PrimaryButtonProps) {
  return (
    <Pressable
      disabled={disabled}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={({ pressed }) => [
        styles.button,
        shadows.neon,
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}>
      {typeof children === 'string' ? <Text style={styles.label}>{children}</Text> : children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: palette.neon,
    borderRadius: radii.pill,
    justifyContent: 'center',
    minHeight: 58,
    paddingHorizontal: spacing.lg,
  },
  disabled: {
    opacity: 0.45,
  },
  label: {
    color: '#08100A',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  pressed: {
    transform: [{ scale: 0.98 }],
  },
});

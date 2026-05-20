import * as Haptics from 'expo-haptics';
import { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette, radii, shadows, spacing } from '@/constants/theme';

type ScannerActionCardProps = {
  title: string;
  subtitle: string;
  accent: string;
  icon: LucideIcon;
  onPress: () => void;
};

export function ScannerActionCard({
  title,
  subtitle,
  accent,
  icon: Icon,
  onPress,
}: ScannerActionCardProps) {
  return (
    <Pressable
      onPress={() => {
        Haptics.selectionAsync();
        onPress();
      }}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={[styles.iconShell, { backgroundColor: `${accent}20` }]}>
        <Icon color={accent} size={34} strokeWidth={2.4} />
      </View>
      <View style={styles.copy}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <View style={[styles.glow, { backgroundColor: accent }]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radii.xl,
    borderWidth: 1,
    gap: spacing.lg,
    minHeight: 220,
    overflow: 'hidden',
    padding: spacing.lg,
    ...shadows.neon,
  },
  copy: {
    gap: spacing.sm,
  },
  glow: {
    borderRadius: 100,
    bottom: -70,
    height: 150,
    opacity: 0.16,
    position: 'absolute',
    right: -40,
    width: 150,
  },
  iconShell: {
    alignItems: 'center',
    borderRadius: radii.lg,
    height: 68,
    justifyContent: 'center',
    width: 68,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.985 }],
  },
  subtitle: {
    color: palette.muted,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 22,
  },
  title: {
    color: palette.text,
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
});

import { KeyboardTypeOptions, StyleSheet, Text, TextInput, View } from 'react-native';

import { palette, radii, spacing } from '@/constants/theme';

type MetricInputProps = {
  label: string;
  value: string;
  unit: string;
  placeholder: string;
  onChangeText: (value: string) => void;
  keyboardType?: KeyboardTypeOptions;
};

export function MetricInput({
  label,
  value,
  unit,
  placeholder,
  onChangeText,
  keyboardType = 'decimal-pad',
}: MetricInputProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputShell}>
        <TextInput
          keyboardAppearance="dark"
          keyboardType={keyboardType}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={palette.muted}
          style={styles.input}
          value={value}
        />
        <Text style={styles.unit}>{unit}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    color: palette.text,
    flex: 1,
    fontSize: 22,
    fontWeight: '700',
    paddingVertical: spacing.md,
  },
  inputShell: {
    alignItems: 'center',
    backgroundColor: palette.surfaceElevated,
    borderColor: palette.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
  },
  label: {
    color: palette.muted,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.4,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
  },
  unit: {
    color: palette.violet,
    fontSize: 14,
    fontWeight: '800',
  },
  wrapper: {
    gap: spacing.xs,
  },
});

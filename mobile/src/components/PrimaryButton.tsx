import type { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export function PrimaryButton({
  children,
  onPress,
  disabled,
  testID,
}: PropsWithChildren<{ onPress: () => void; disabled?: boolean; testID?: string }>) {
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        disabled ? styles.disabled : null,
        pressed && !disabled ? styles.pressed : null,
      ]}
      accessibilityRole="button"
    >
      <Text style={styles.text}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#111827',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  pressed: { opacity: 0.9 },
  disabled: { backgroundColor: '#9CA3AF' },
  text: { color: '#fff', fontSize: 16, fontWeight: '600' },
});


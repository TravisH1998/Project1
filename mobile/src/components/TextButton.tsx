import type { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export function TextButton({
  children,
  onPress,
  disabled,
}: PropsWithChildren<{ onPress: () => void; disabled?: boolean }>) {
  return (
    <Pressable onPress={onPress} disabled={disabled} style={styles.wrap} accessibilityRole="button">
      <Text style={[styles.text, disabled ? styles.disabled : null]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 2 },
  text: { color: '#2563EB', fontSize: 15, fontWeight: '600' },
  disabled: { color: '#9CA3AF' },
});


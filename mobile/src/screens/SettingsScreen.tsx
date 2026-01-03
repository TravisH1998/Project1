import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { PrimaryButton } from '../components/PrimaryButton';
import { resetDb } from '../db/db';

export function SettingsScreen() {
  const [resetting, setResetting] = useState(false);

  function confirmReset() {
    Alert.alert('Reset local data?', 'This deletes all pets and bookings on this device.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: async () => {
          setResetting(true);
          try {
            await resetDb();
          } finally {
            setResetting(false);
          }
        },
      },
    ]);
  }

  return (
    <Screen>
      <View style={styles.card}>
        <Text style={styles.title}>Offline-only mode</Text>
        <Text style={styles.body}>
          This scaffold does not call any APIs. All data is stored locally (SQLite) so it works without internet.
        </Text>
      </View>

      <PrimaryButton onPress={confirmReset} disabled={resetting}>
        {resetting ? 'Resetting…' : 'Reset local data'}
      </PrimaryButton>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 14,
    backgroundColor: '#F9FAFB',
    gap: 6,
  },
  title: { fontSize: 16, fontWeight: '800', color: '#111827' },
  body: { fontSize: 14, color: '#374151' },
});


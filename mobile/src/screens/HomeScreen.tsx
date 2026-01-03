import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { PrimaryButton } from '../components/PrimaryButton';
import { countBookings, countUpcomingBookings } from '../db/bookings';
import { countPets } from '../db/pets';

export function HomeScreen() {
  const [pets, setPets] = useState<number>(0);
  const [bookings, setBookings] = useState<number>(0);
  const [upcoming7d, setUpcoming7d] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [p, b, u] = await Promise.all([
        countPets(),
        countBookings(),
        countUpcomingBookings(Date.now() + 7 * 24 * 60 * 60 * 1000),
      ]);
      setPets(p);
      setBookings(b);
      setUpcoming7d(u);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <Screen>
      <View style={styles.card}>
        <Text style={styles.title}>Offline pet sitting booking scaffold</Text>
        <Text style={styles.subtitle}>Everything is stored locally on this device (SQLite).</Text>
      </View>

      <View style={styles.grid}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Pets</Text>
          <Text style={styles.statValue}>{pets}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Bookings</Text>
          <Text style={styles.statValue}>{bookings}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Upcoming (7d)</Text>
          <Text style={styles.statValue}>{upcoming7d}</Text>
        </View>
      </View>

      <PrimaryButton onPress={refresh} disabled={loading}>
        {loading ? 'Refreshing…' : 'Refresh'}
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
  title: { fontSize: 18, fontWeight: '700', color: '#111827' },
  subtitle: { fontSize: 14, color: '#374151' },
  grid: { gap: 10 },
  stat: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 14,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statLabel: { fontSize: 15, color: '#374151', fontWeight: '600' },
  statValue: { fontSize: 16, color: '#111827', fontWeight: '800' },
});


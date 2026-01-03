import { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, type NavigationProp, useNavigation } from '@react-navigation/native';
import type { BookingsStackParamList } from '../navigation/types';
import { Screen } from '../components/Screen';
import { PrimaryButton } from '../components/PrimaryButton';
import { TextButton } from '../components/TextButton';
import { deleteBooking, listBookings } from '../db/bookings';
import { formatDateRange } from '../lib/dates';
import type { BookingWithPet } from '../types';

export function BookingsListScreen() {
  const navigation = useNavigation<NavigationProp<BookingsStackParamList>>();
  const [bookings, setBookings] = useState<BookingWithPet[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setBookings(await listBookings());
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh])
  );

  const confirmDelete = useCallback(
    (booking: BookingWithPet) => {
      Alert.alert('Delete booking?', `${booking.petName ?? 'Unknown pet'} • ${formatDateRange(booking.startAt, booking.endAt)}`, [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteBooking(booking.id);
            await refresh();
          },
        },
      ]);
    },
    [refresh]
  );

  return (
    <Screen>
      <PrimaryButton onPress={() => navigation.navigate('BookingForm')}>New Booking</PrimaryButton>

      <View style={styles.headerRow}>
        <Text style={styles.headerText}>All bookings</Text>
        <Text style={styles.muted}>{loading ? 'Loading…' : `${bookings.length} total`}</Text>
      </View>

      <FlatList
        data={bookings}
        keyExtractor={(b) => b.id}
        contentContainerStyle={bookings.length ? undefined : styles.emptyContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No bookings yet. Create one after adding pets.</Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => navigation.navigate('BookingForm', { bookingId: item.id })}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.petName ?? 'Unknown pet'}</Text>
              <Text style={styles.meta}>
                {formatDateRange(item.startAt, item.endAt)} • {item.status}
              </Text>
              <Text style={styles.meta}>Owner: {item.ownerName}</Text>
            </View>
            <TextButton onPress={() => confirmDelete(item)}>Delete</TextButton>
          </Pressable>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerText: { fontSize: 16, fontWeight: '700', color: '#111827' },
  muted: { fontSize: 13, color: '#6B7280' },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  title: { fontSize: 16, fontWeight: '800', color: '#111827' },
  meta: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  emptyContainer: { flexGrow: 1, justifyContent: 'center' },
  emptyText: { textAlign: 'center', color: '#6B7280', fontSize: 14 },
});


import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BookingsStackParamList } from '../navigation/types';
import { Screen } from '../components/Screen';
import { PrimaryButton } from '../components/PrimaryButton';
import { TextButton } from '../components/TextButton';
import { deleteBooking, getBookingById, upsertBooking } from '../db/bookings';
import { listPets } from '../db/pets';
import { parseDateInput, formatDate } from '../lib/dates';
import { createLocalId } from '../lib/id';
import type { Booking, BookingStatus, Pet } from '../types';

type Props = NativeStackScreenProps<BookingsStackParamList, 'BookingForm'>;

const STATUSES: BookingStatus[] = ['requested', 'confirmed', 'completed', 'cancelled'];

export function BookingFormScreen({ route, navigation }: Props) {
  const bookingId = route.params?.bookingId;
  const isEdit = Boolean(bookingId);

  const [loading, setLoading] = useState<boolean>(true);
  const [pets, setPets] = useState<Pet[]>([]);
  const [petId, setPetId] = useState<string>('');
  const [ownerName, setOwnerName] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [status, setStatus] = useState<BookingStatus>('requested');
  const [notes, setNotes] = useState<string>('');
  const [pickerOpen, setPickerOpen] = useState(false);

  const selectedPet = useMemo(() => pets.find((p) => p.id === petId) ?? null, [pets, petId]);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const p = await listPets();
      setPets(p);

      if (bookingId) {
        const existing = await getBookingById(bookingId);
        if (existing) {
          setPetId(existing.petId);
          setOwnerName(existing.ownerName);
          setStartDate(formatDate(existing.startAt));
          setEndDate(formatDate(existing.endAt));
          setStatus(existing.status);
          setNotes(existing.notes ?? '');
        }
      } else {
        // Defaults for new booking.
        if (!petId && p.length) setPetId(p[0].id);
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const iso = `${yyyy}-${mm}-${dd}`;
        if (!startDate) setStartDate(iso);
        if (!endDate) setEndDate(iso);
      }
    } finally {
      setLoading(false);
    }
  }, [bookingId, petId, startDate, endDate]);

  useEffect(() => {
    void refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const canSave = useMemo(() => {
    if (loading) return false;
    if (!petId) return false;
    if (!ownerName.trim()) return false;
    const s = parseDateInput(startDate);
    const e = parseDateInput(endDate);
    if (!s || !e) return false;
    if (e < s) return false;
    return true;
  }, [loading, petId, ownerName, startDate, endDate]);

  async function onSave() {
    const s = parseDateInput(startDate);
    const e = parseDateInput(endDate);
    if (!petId) {
      Alert.alert('Pet required', 'Please select a pet.');
      return;
    }
    if (!ownerName.trim()) {
      Alert.alert('Owner required', 'Please enter the owner name.');
      return;
    }
    if (!s || !e) {
      Alert.alert('Invalid dates', 'Please use YYYY-MM-DD for start/end dates.');
      return;
    }
    if (e < s) {
      Alert.alert('Invalid date range', 'End date must be on/after the start date.');
      return;
    }

    const now = Date.now();
    const booking: Booking = {
      id: bookingId ?? createLocalId('booking'),
      petId,
      ownerName: ownerName.trim(),
      startAt: s,
      endAt: e,
      status,
      notes: notes.trim() ? notes.trim() : null,
      createdAt: now,
      updatedAt: now,
    };

    if (bookingId) {
      const existing = await getBookingById(bookingId);
      if (existing) booking.createdAt = existing.createdAt;
    }

    await upsertBooking(booking);
    navigation.goBack();
  }

  function onDelete() {
    if (!bookingId) return;
    Alert.alert('Delete booking?', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteBooking(bookingId);
          navigation.goBack();
        },
      },
    ]);
  }

  if (!loading && pets.length === 0) {
    return (
      <Screen>
        <Text style={styles.emptyTitle}>Add a pet first</Text>
        <Text style={styles.emptyText}>
          Bookings must be attached to a pet. Go to the Pets tab and create your first pet.
        </Text>
        <PrimaryButton onPress={() => navigation.goBack()}>Back</PrimaryButton>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.field}>
        <Text style={styles.label}>Pet</Text>
        <Pressable style={styles.select} onPress={() => setPickerOpen(true)} disabled={loading}>
          <Text style={styles.selectText}>{selectedPet ? selectedPet.name : loading ? 'Loading…' : 'Select pet'}</Text>
        </Pressable>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Owner name</Text>
        <TextInput
          value={ownerName}
          onChangeText={setOwnerName}
          placeholder={loading ? 'Loading…' : 'e.g. Alex'}
          style={styles.input}
          editable={!loading}
        />
      </View>

      <View style={styles.twoCol}>
        <View style={[styles.field, { flex: 1 }]}>
          <Text style={styles.label}>Start (YYYY-MM-DD)</Text>
          <TextInput
            value={startDate}
            onChangeText={setStartDate}
            placeholder="2026-01-03"
            style={styles.input}
            editable={!loading}
            autoCapitalize="none"
          />
        </View>
        <View style={[styles.field, { flex: 1 }]}>
          <Text style={styles.label}>End (YYYY-MM-DD)</Text>
          <TextInput
            value={endDate}
            onChangeText={setEndDate}
            placeholder="2026-01-05"
            style={styles.input}
            editable={!loading}
            autoCapitalize="none"
          />
        </View>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Status</Text>
        <View style={styles.statusRow}>
          {STATUSES.map((s) => (
            <Pressable
              key={s}
              onPress={() => setStatus(s)}
              style={[styles.statusChip, status === s ? styles.statusChipActive : null]}
            >
              <Text style={[styles.statusText, status === s ? styles.statusTextActive : null]}>{s}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Notes</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder={loading ? 'Loading…' : 'Drop-off details, instructions…'}
          style={[styles.input, styles.multiline]}
          multiline
          editable={!loading}
        />
      </View>

      <PrimaryButton onPress={onSave} disabled={!canSave}>
        {isEdit ? 'Save changes' : 'Create booking'}
      </PrimaryButton>

      {isEdit ? <TextButton onPress={onDelete}>Delete booking</TextButton> : null}

      <Modal visible={pickerOpen} transparent animationType="slide" onRequestClose={() => setPickerOpen(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setPickerOpen(false)} />
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Select a pet</Text>
          <FlatList
            data={pets}
            keyExtractor={(p) => p.id}
            renderItem={({ item }) => (
              <Pressable
                style={styles.modalRow}
                onPress={() => {
                  setPetId(item.id);
                  setPickerOpen(false);
                }}
              >
                <Text style={styles.modalRowText}>{item.name}</Text>
                <Text style={styles.modalRowMeta}>{item.species ?? '—'}</Text>
              </Pressable>
            )}
          />
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: { gap: 6 },
  label: { fontSize: 13, color: '#374151', fontWeight: '700' },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#fff',
    color: '#111827',
  },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  twoCol: { flexDirection: 'row', gap: 10 },
  select: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  selectText: { fontSize: 15, color: '#111827', fontWeight: '600' },
  statusRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  statusChip: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#D1D5DB',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#fff',
  },
  statusChipActive: { backgroundColor: '#111827', borderColor: '#111827' },
  statusText: { fontSize: 13, fontWeight: '700', color: '#374151' },
  statusTextActive: { color: '#fff' },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: '#111827' },
  emptyText: { fontSize: 14, color: '#6B7280', marginBottom: 10 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.25)' },
  modalCard: {
    maxHeight: '60%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 14,
    gap: 10,
  },
  modalTitle: { fontSize: 16, fontWeight: '800', color: '#111827' },
  modalRow: {
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  modalRowText: { fontSize: 15, fontWeight: '700', color: '#111827' },
  modalRowMeta: { fontSize: 13, color: '#6B7280', marginTop: 2 },
});


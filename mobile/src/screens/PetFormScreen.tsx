import { useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { PetsStackParamList } from '../navigation/types';
import { Screen } from '../components/Screen';
import { PrimaryButton } from '../components/PrimaryButton';
import { TextButton } from '../components/TextButton';
import { deletePet, getPetById, upsertPet } from '../db/pets';
import { createLocalId } from '../lib/id';
import type { Pet } from '../types';

type Props = NativeStackScreenProps<PetsStackParamList, 'PetForm'>;

export function PetFormScreen({ route, navigation }: Props) {
  const petId = route.params?.petId;
  const isEdit = Boolean(petId);

  const [loading, setLoading] = useState<boolean>(!!petId);
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function run() {
      if (!petId) return;
      setLoading(true);
      try {
        const p = await getPetById(petId);
        if (!cancelled && p) {
          setName(p.name);
          setSpecies(p.species ?? '');
          setNotes(p.notes ?? '');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void run();
    return () => {
      cancelled = true;
    };
  }, [petId]);

  const canSave = useMemo(() => name.trim().length > 0 && !loading, [name, loading]);

  async function onSave() {
    if (!name.trim()) {
      Alert.alert('Name required', 'Please enter a pet name.');
      return;
    }
    const now = Date.now();
    const pet: Pet = {
      id: petId ?? createLocalId('pet'),
      name: name.trim(),
      species: species.trim() ? species.trim() : null,
      notes: notes.trim() ? notes.trim() : null,
      createdAt: petId ? now : now,
      updatedAt: now,
    };
    if (petId) {
      const existing = await getPetById(petId);
      if (existing) pet.createdAt = existing.createdAt;
    }

    await upsertPet(pet);
    navigation.goBack();
  }

  function onDelete() {
    if (!petId) return;
    Alert.alert('Delete pet?', 'This will also delete all bookings for this pet.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deletePet(petId);
          navigation.goBack();
        },
      },
    ]);
  }

  return (
    <Screen>
      <View style={styles.field}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder={loading ? 'Loading…' : 'e.g. Luna'}
          style={styles.input}
          editable={!loading}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Species</Text>
        <TextInput
          value={species}
          onChangeText={setSpecies}
          placeholder={loading ? 'Loading…' : 'e.g. Dog'}
          style={styles.input}
          editable={!loading}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Notes</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder={loading ? 'Loading…' : 'Feeding schedule, meds, quirks…'}
          style={[styles.input, styles.multiline]}
          multiline
          editable={!loading}
        />
      </View>

      <PrimaryButton onPress={onSave} disabled={!canSave}>
        {isEdit ? 'Save changes' : 'Create pet'}
      </PrimaryButton>

      {isEdit ? <TextButton onPress={onDelete}>Delete pet</TextButton> : null}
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
});


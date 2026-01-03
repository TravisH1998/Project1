import { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, type NavigationProp, useNavigation } from '@react-navigation/native';
import type { PetsStackParamList } from '../navigation/types';
import { Screen } from '../components/Screen';
import { PrimaryButton } from '../components/PrimaryButton';
import { TextButton } from '../components/TextButton';
import { deletePet, listPets } from '../db/pets';
import type { Pet } from '../types';

export function PetsListScreen() {
  const navigation = useNavigation<NavigationProp<PetsStackParamList>>();
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setPets(await listPets());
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
    (pet: Pet) => {
      Alert.alert('Delete pet?', `This will also delete bookings for ${pet.name}.`, [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deletePet(pet.id);
            await refresh();
          },
        },
      ]);
    },
    [refresh]
  );

  return (
    <Screen>
      <PrimaryButton onPress={() => navigation.navigate('PetForm')}>Add Pet</PrimaryButton>

      <View style={styles.headerRow}>
        <Text style={styles.headerText}>Your pets</Text>
        <Text style={styles.muted}>{loading ? 'Loading…' : `${pets.length} total`}</Text>
      </View>

      <FlatList
        data={pets}
        keyExtractor={(p) => p.id}
        contentContainerStyle={pets.length ? undefined : styles.emptyContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No pets yet. Add your first pet to start creating bookings.</Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => navigation.navigate('PetForm', { petId: item.id })}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.petName}>{item.name}</Text>
              <Text style={styles.petMeta}>{item.species ? item.species : 'Species: —'}</Text>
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
    alignItems: 'center',
    gap: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  petName: { fontSize: 16, fontWeight: '700', color: '#111827' },
  petMeta: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  emptyContainer: { flexGrow: 1, justifyContent: 'center' },
  emptyText: { textAlign: 'center', color: '#6B7280', fontSize: 14 },
});


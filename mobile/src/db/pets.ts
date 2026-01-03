import { getDb } from './db';
import type { Pet } from '../types';

function rowToPet(row: any): Pet {
  return {
    id: String(row.id),
    name: String(row.name),
    species: row.species ?? null,
    notes: row.notes ?? null,
    createdAt: Number(row.created_at),
    updatedAt: Number(row.updated_at),
  };
}

export async function listPets(): Promise<Pet[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<any>(
    'SELECT id, name, species, notes, created_at, updated_at FROM pets ORDER BY name ASC;'
  );
  return rows.map(rowToPet);
}

export async function getPetById(id: string): Promise<Pet | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<any>(
    'SELECT id, name, species, notes, created_at, updated_at FROM pets WHERE id = ?;',
    [id]
  );
  return row ? rowToPet(row) : null;
}

export async function upsertPet(pet: Pet): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `
    INSERT INTO pets (id, name, species, notes, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      name = excluded.name,
      species = excluded.species,
      notes = excluded.notes,
      updated_at = excluded.updated_at;
    `,
    [pet.id, pet.name, pet.species, pet.notes, pet.createdAt, pet.updatedAt]
  );
}

export async function deletePet(id: string): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM pets WHERE id = ?;', [id]);
}

export async function countPets(): Promise<number> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ c: number }>('SELECT COUNT(*) as c FROM pets;');
  return row?.c ?? 0;
}


import * as SQLite from 'expo-sqlite';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) dbPromise = SQLite.openDatabaseAsync('petsitting.db');
  return dbPromise;
}

export async function initDb(): Promise<void> {
  const db = await getDb();

  // WAL improves resilience/perf for offline-first local apps.
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.execAsync('PRAGMA foreign_keys = ON;');

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS pets (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      species TEXT,
      notes TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
  `);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY NOT NULL,
      pet_id TEXT NOT NULL,
      owner_name TEXT NOT NULL,
      start_at INTEGER NOT NULL,
      end_at INTEGER NOT NULL,
      status TEXT NOT NULL,
      notes TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE
    );
  `);

  await db.execAsync('CREATE INDEX IF NOT EXISTS idx_bookings_pet_id ON bookings(pet_id);');
  await db.execAsync('CREATE INDEX IF NOT EXISTS idx_bookings_start_at ON bookings(start_at);');
}

export async function resetDb(): Promise<void> {
  const db = await getDb();
  await db.execAsync('DELETE FROM bookings;');
  await db.execAsync('DELETE FROM pets;');
}


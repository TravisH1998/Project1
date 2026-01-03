import { getDb } from './db';
import type { Booking, BookingStatus, BookingWithPet } from '../types';

function normalizeStatus(status: any): BookingStatus {
  const s = String(status);
  if (s === 'requested' || s === 'confirmed' || s === 'completed' || s === 'cancelled') return s;
  return 'requested';
}

function rowToBooking(row: any): Booking {
  return {
    id: String(row.id),
    petId: String(row.pet_id),
    ownerName: String(row.owner_name),
    startAt: Number(row.start_at),
    endAt: Number(row.end_at),
    status: normalizeStatus(row.status),
    notes: row.notes ?? null,
    createdAt: Number(row.created_at),
    updatedAt: Number(row.updated_at),
  };
}

export async function listBookings(): Promise<BookingWithPet[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<any>(
    `
    SELECT
      b.id, b.pet_id, b.owner_name, b.start_at, b.end_at, b.status, b.notes, b.created_at, b.updated_at,
      p.name as pet_name
    FROM bookings b
    LEFT JOIN pets p ON p.id = b.pet_id
    ORDER BY b.start_at DESC;
    `
  );
  return rows.map((r) => ({ ...rowToBooking(r), petName: r.pet_name ?? null }));
}

export async function getBookingById(id: string): Promise<Booking | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<any>(
    `
    SELECT id, pet_id, owner_name, start_at, end_at, status, notes, created_at, updated_at
    FROM bookings
    WHERE id = ?;
    `,
    [id]
  );
  return row ? rowToBooking(row) : null;
}

export async function upsertBooking(booking: Booking): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `
    INSERT INTO bookings (id, pet_id, owner_name, start_at, end_at, status, notes, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      pet_id = excluded.pet_id,
      owner_name = excluded.owner_name,
      start_at = excluded.start_at,
      end_at = excluded.end_at,
      status = excluded.status,
      notes = excluded.notes,
      updated_at = excluded.updated_at;
    `,
    [
      booking.id,
      booking.petId,
      booking.ownerName,
      booking.startAt,
      booking.endAt,
      booking.status,
      booking.notes,
      booking.createdAt,
      booking.updatedAt,
    ]
  );
}

export async function deleteBooking(id: string): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM bookings WHERE id = ?;', [id]);
}

export async function countBookings(): Promise<number> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ c: number }>('SELECT COUNT(*) as c FROM bookings;');
  return row?.c ?? 0;
}

export async function countUpcomingBookings(untilEpochMs: number): Promise<number> {
  const db = await getDb();
  const now = Date.now();
  const row = await db.getFirstAsync<{ c: number }>(
    'SELECT COUNT(*) as c FROM bookings WHERE start_at >= ? AND start_at <= ? AND status != ?;',
    [now, untilEpochMs, 'cancelled']
  );
  return row?.c ?? 0;
}


export type ISODateString = string; // e.g. "2026-01-03"

export type Pet = {
  id: string;
  name: string;
  species: string | null;
  notes: string | null;
  createdAt: number; // epoch ms
  updatedAt: number; // epoch ms
};

export type BookingStatus = 'requested' | 'confirmed' | 'completed' | 'cancelled';

export type Booking = {
  id: string;
  petId: string;
  ownerName: string;
  startAt: number; // epoch ms
  endAt: number; // epoch ms
  status: BookingStatus;
  notes: string | null;
  createdAt: number; // epoch ms
  updatedAt: number; // epoch ms
};

export type BookingWithPet = Booking & {
  petName: string | null;
};


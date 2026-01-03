export function formatDate(epochMs: number): string {
  const d = new Date(epochMs);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function parseDateInput(value: string): number | null {
  // Expect YYYY-MM-DD (local date).
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!m) return null;
  const yyyy = Number(m[1]);
  const mm = Number(m[2]);
  const dd = Number(m[3]);
  if (!Number.isFinite(yyyy) || !Number.isFinite(mm) || !Number.isFinite(dd)) return null;
  const d = new Date(yyyy, mm - 1, dd, 9, 0, 0, 0); // avoid DST edge by using morning local time
  if (d.getFullYear() !== yyyy || d.getMonth() !== mm - 1 || d.getDate() !== dd) return null;
  return d.getTime();
}

export function formatDateRange(startAt: number, endAt: number): string {
  const start = formatDate(startAt);
  const end = formatDate(endAt);
  return startAt === endAt ? start : `${start} → ${end}`;
}


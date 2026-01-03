export function createLocalId(prefix: string): string {
  // Offline-only: stable-enough locally without adding crypto deps.
  const rand = Math.random().toString(16).slice(2);
  return `${prefix}_${Date.now().toString(16)}_${rand}`;
}


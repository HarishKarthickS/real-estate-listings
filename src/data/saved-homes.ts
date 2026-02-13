const STORAGE_KEY = "lotline.saved";

function readIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string");
  } catch {
    return [];
  }
}

function writeIds(ids: string[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

export function loadSavedIds(): string[] {
  return readIds();
}

export function isSaved(id: string): boolean {
  return readIds().includes(id);
}

export function toggleSaved(id: string): string[] {
  const current = readIds();
  const next = current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id];
  writeIds(next);
  return next;
}

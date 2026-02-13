import { toggleCompareId } from "@/domain/compare";

const STORAGE_KEY = "lotline.compare";

function readIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string").slice(0, 2);
  } catch {
    return [];
  }
}

function writeIds(ids: string[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

export function loadCompareIds(): string[] {
  return readIds();
}

export function toggleCompare(id: string): string[] {
  const next = toggleCompareId(readIds(), id);
  writeIds(next);
  return next;
}

export function clearCompare(): void {
  writeIds([]);
}

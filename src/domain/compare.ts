import type { Listing } from "@/domain/listing";

export const COMPARE_LIMIT = 2;

export function toggleCompareId(ids: string[], listingId: string): string[] {
  if (ids.includes(listingId)) {
    return ids.filter((id) => id !== listingId);
  }
  if (ids.length >= COMPARE_LIMIT) {
    return [ids[1] ?? listingId, listingId];
  }
  return [...ids, listingId];
}

export function pairListings(
  listings: Listing[],
  ids: string[],
): [Listing | null, Listing | null] {
  const first = listings.find((item) => item.id === ids[0]) ?? null;
  const second = listings.find((item) => item.id === ids[1]) ?? null;
  return [first, second];
}

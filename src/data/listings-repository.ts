import { listingMatches, type ListingFilters } from "@/domain/filters";
import { sortListings, type SortKey } from "@/domain/sort";
import type { Listing, OpenHouse } from "@/domain/listing";
import { LISTINGS } from "@/data/seed";

export function listListings(): Listing[] {
  return LISTINGS;
}

export function getListing(id: string): Listing | undefined {
  return LISTINGS.find((item) => item.id === id);
}

export function searchListings(
  filters: ListingFilters,
  sort: SortKey,
): Listing[] {
  const matched = LISTINGS.filter((item) => listingMatches(item, filters));
  return sortListings(matched, sort);
}

export type AreaChip = {
  name: string;
  city: string;
  count: number;
};

export function listAreaChips(): AreaChip[] {
  const map = new Map<string, AreaChip>();
  for (const listing of LISTINGS) {
    const current = map.get(listing.area);
    if (current) {
      current.count += 1;
    } else {
      map.set(listing.area, {
        name: listing.area,
        city: listing.city,
        count: 1,
      });
    }
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export type OpenHouseRow = {
  listing: Listing;
  slot: OpenHouse;
};

export function listOpenHouses(): OpenHouseRow[] {
  const rows: OpenHouseRow[] = [];
  for (const listing of LISTINGS) {
    for (const slot of listing.openHouses) {
      rows.push({ listing, slot });
    }
  }
  rows.sort((a, b) => a.slot.startsAt.localeCompare(b.slot.startsAt));
  return rows;
}

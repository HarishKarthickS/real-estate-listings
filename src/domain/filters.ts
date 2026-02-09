import {
  PROPERTY_TYPES,
  type Listing,
  type PropertyType,
} from "@/domain/listing";

export type ListingFilters = {
  query: string;
  area: string;
  minPrice: number | null;
  maxPrice: number | null;
  beds: number | null;
  baths: number | null;
  type: PropertyType | null;
  minSqft: number | null;
  maxSqft: number | null;
};

export const EMPTY_FILTERS: ListingFilters = {
  query: "",
  area: "",
  minPrice: null,
  maxPrice: null,
  beds: null,
  baths: null,
  type: null,
  minSqft: null,
  maxSqft: null,
};

export function parsePropertyType(value: string | undefined): PropertyType | null {
  if (!value) return null;
  return PROPERTY_TYPES.includes(value as PropertyType)
    ? (value as PropertyType)
    : null;
}

export function parsePositiveInt(value: string | undefined): number | null {
  if (!value) return null;
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function listingMatches(listing: Listing, filters: ListingFilters): boolean {
  const haystack = `${listing.address} ${listing.area} ${listing.city} ${listing.pin}`
    .toLowerCase()
    .trim();
  if (filters.query && !haystack.includes(filters.query.toLowerCase().trim())) {
    return false;
  }
  if (filters.area && listing.area !== filters.area) {
    return false;
  }
  if (filters.minPrice != null && listing.price < filters.minPrice) {
    return false;
  }
  if (filters.maxPrice != null && listing.price > filters.maxPrice) {
    return false;
  }
  if (filters.beds != null && listing.beds < filters.beds) {
    return false;
  }
  if (filters.baths != null && listing.baths < filters.baths) {
    return false;
  }
  if (filters.type && listing.type !== filters.type) {
    return false;
  }
  if (filters.minSqft != null && listing.sqft < filters.minSqft) {
    return false;
  }
  if (filters.maxSqft != null && listing.sqft > filters.maxSqft) {
    return false;
  }
  return true;
}

export function hasActiveFilters(filters: ListingFilters): boolean {
  return (
    filters.query !== "" ||
    filters.area !== "" ||
    filters.minPrice != null ||
    filters.maxPrice != null ||
    filters.beds != null ||
    filters.baths != null ||
    filters.type != null ||
    filters.minSqft != null ||
    filters.maxSqft != null
  );
}

import type { Listing } from "@/domain/listing";

export const SORT_KEYS = ["newest", "price-asc", "price-desc"] as const;

export type SortKey = (typeof SORT_KEYS)[number];

export const SORT_LABEL: Record<SortKey, string> = {
  newest: "Newest listed",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
};

export function parseSort(value: string | undefined): SortKey {
  if (value && SORT_KEYS.includes(value as SortKey)) {
    return value as SortKey;
  }
  return "newest";
}

export function sortListings(listings: Listing[], sort: SortKey): Listing[] {
  const copy = [...listings];
  copy.sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    return b.listedOn.localeCompare(a.listedOn);
  });
  return copy;
}

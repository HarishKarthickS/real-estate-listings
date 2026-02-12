import Link from "next/link";
import {
  EMPTY_FILTERS,
  parsePositiveInt,
  parsePropertyType,
  type ListingFilters,
} from "@/domain/filters";
import { parseSort } from "@/domain/sort";
import { listAreaChips, searchListings } from "@/data/listings-repository";
import { formatInr } from "@/domain/listing";
import { SearchFilters } from "@/ui/SearchFilters";
import { EmptyState } from "@/ui/EmptyState";

type Search = {
  q?: string;
  area?: string;
  minPrice?: string;
  maxPrice?: string;
  beds?: string;
  baths?: string;
  type?: string;
  minSqft?: string;
  maxSqft?: string;
  sort?: string;
  view?: string;
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const params = await searchParams;
  const filters: ListingFilters = {
    ...EMPTY_FILTERS,
    query: params.q?.trim() ?? "",
    area: params.area?.trim() ?? "",
    minPrice: parsePositiveInt(params.minPrice),
    maxPrice: parsePositiveInt(params.maxPrice),
    beds: parsePositiveInt(params.beds),
    baths: parsePositiveInt(params.baths),
    type: parsePropertyType(params.type),
    minSqft: parsePositiveInt(params.minSqft),
    maxSqft: parsePositiveInt(params.maxSqft),
  };
  const sort = parseSort(params.sort);
  const view = params.view === "list" ? "list" : "cards";
  const listings = searchListings(filters, sort);
  const areas = listAreaChips();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight">Homes for sale</h1>
        <p className="mt-1 text-sm text-muted">
          Filter by neighborhood, price, beds, baths, type, and square footage.
        </p>
      </div>
      <SearchFilters
        filters={filters}
        sort={sort}
        view={view}
        areas={areas}
        resultCount={listings.length}
      />
      <div className="mt-6">
        {listings.length === 0 ? (
          <EmptyState
            title="No homes match these filters"
            body="Clear a filter, pick another area chip, or search a different neighborhood."
            href="/"
            hrefLabel="Clear filters"
          />
        ) : (
          <ul className="divide-y divide-line rounded-xl border border-line bg-card">
            {listings.map((listing) => (
              <li key={listing.id} className="px-4 py-3 text-sm">
                <span className="font-semibold">{formatInr(listing.price)}</span>
                <span className="text-muted"> · {listing.area}</span>
                <p>{listing.address}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

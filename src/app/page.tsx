import {
  EMPTY_FILTERS,
  parsePositiveInt,
  parsePropertyType,
  type ListingFilters,
} from "@/domain/filters";
import { parseSort } from "@/domain/sort";
import {
  listAreaChips,
  searchListings,
} from "@/data/listings-repository";
import { SearchFilters } from "@/ui/SearchFilters";
import { ListingResults } from "@/ui/ListingResults";
import { EmptyState } from "@/ui/EmptyState";
import { CompareBar } from "@/ui/CompareBar";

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
          Area chips stand in for a map.
        </p>
      </div>
      <SearchFilters
        filters={filters}
        sort={sort}
        view={view}
        areas={areas}
        resultCount={listings.length}
      />
      <div className="mt-6 pb-20">
        {listings.length === 0 ? (
          <EmptyState
            title="No homes match these filters"
            body="Clear a filter, pick another area chip, or search a different neighborhood. Seed inventory covers Bengaluru, Chennai, and Mumbai."
            href="/"
            hrefLabel="Clear filters"
          />
        ) : (
          <ListingResults listings={listings} view={view} />
        )}
      </div>
      <CompareBar />
    </main>
  );
}

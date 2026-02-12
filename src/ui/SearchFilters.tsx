"use client";

import { useRouter } from "next/navigation";
import { PROPERTY_TYPE_LABEL, PROPERTY_TYPES } from "@/domain/listing";
import type { ListingFilters } from "@/domain/filters";
import { SORT_KEYS, SORT_LABEL, type SortKey } from "@/domain/sort";
import type { AreaChip } from "@/data/listings-repository";

function setParam(
  params: URLSearchParams,
  key: string,
  value: string | null,
): void {
  if (!value) params.delete(key);
  else params.set(key, value);
}

export function SearchFilters({
  filters,
  sort,
  view,
  areas,
  resultCount,
}: {
  filters: ListingFilters;
  sort: SortKey;
  view: "cards" | "list";
  areas: AreaChip[];
  resultCount: number;
}) {
  const router = useRouter();

  function push(mutate: (params: URLSearchParams) => void) {
    const params = new URLSearchParams();
    if (filters.query) params.set("q", filters.query);
    if (filters.area) params.set("area", filters.area);
    if (filters.minPrice) params.set("minPrice", String(filters.minPrice));
    if (filters.maxPrice) params.set("maxPrice", String(filters.maxPrice));
    if (filters.beds) params.set("beds", String(filters.beds));
    if (filters.baths) params.set("baths", String(filters.baths));
    if (filters.type) params.set("type", filters.type);
    if (filters.minSqft) params.set("minSqft", String(filters.minSqft));
    if (filters.maxSqft) params.set("maxSqft", String(filters.maxSqft));
    if (sort !== "newest") params.set("sort", sort);
    if (view !== "cards") params.set("view", view);
    mutate(params);
    const qs = params.toString();
    router.push(qs ? `/?${qs}` : "/");
  }

  return (
    <section className="space-y-4">
      <form
        className="flex flex-col gap-3 sm:flex-row"
        action="/"
        method="get"
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          push((params) => {
            setParam(params, "q", String(data.get("q") ?? "").trim() || null);
          });
        }}
      >
        <input
          name="q"
          defaultValue={filters.query}
          placeholder="Search area, address, or PIN"
          className="h-11 flex-1 rounded-lg border border-line bg-card px-3 text-sm outline-none ring-accent focus:ring-2"
        />
        <button
          type="submit"
          className="h-11 rounded-lg bg-accent px-5 text-sm font-semibold text-white hover:bg-accent-hover"
        >
          Search
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() =>
            push((params) => {
              params.delete("area");
            })
          }
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${
            filters.area === ""
              ? "border-accent bg-accent text-white"
              : "border-line bg-card text-muted hover:border-accent"
          }`}
        >
          All areas
        </button>
        {areas.map((chip) => (
          <button
            key={chip.name}
            type="button"
            onClick={() =>
              push((params) => {
                setParam(params, "area", chip.name);
              })
            }
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${
              filters.area === chip.name
                ? "border-accent bg-accent text-white"
                : "border-line bg-card text-muted hover:border-accent"
            }`}
          >
            {chip.name}
            <span className="ml-1 opacity-70">{chip.count}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        <label className="text-xs font-medium text-muted">
          Min price (₹)
          <input
            type="number"
            min={0}
            defaultValue={filters.minPrice ?? ""}
            className="mt-1 h-9 w-full rounded-md border border-line bg-card px-2 text-sm text-foreground"
            onBlur={(event) =>
              push((params) =>
                setParam(params, "minPrice", event.target.value || null),
              )
            }
          />
        </label>
        <label className="text-xs font-medium text-muted">
          Max price (₹)
          <input
            type="number"
            min={0}
            defaultValue={filters.maxPrice ?? ""}
            className="mt-1 h-9 w-full rounded-md border border-line bg-card px-2 text-sm text-foreground"
            onBlur={(event) =>
              push((params) =>
                setParam(params, "maxPrice", event.target.value || null),
              )
            }
          />
        </label>
        <label className="text-xs font-medium text-muted">
          Beds (min)
          <select
            value={filters.beds ?? ""}
            onChange={(event) =>
              push((params) => setParam(params, "beds", event.target.value || null))
            }
            className="mt-1 h-9 w-full rounded-md border border-line bg-card px-2 text-sm text-foreground"
          >
            <option value="">Any</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}+
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-muted">
          Baths (min)
          <select
            value={filters.baths ?? ""}
            onChange={(event) =>
              push((params) => setParam(params, "baths", event.target.value || null))
            }
            className="mt-1 h-9 w-full rounded-md border border-line bg-card px-2 text-sm text-foreground"
          >
            <option value="">Any</option>
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n}+
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-muted">
          Type
          <select
            value={filters.type ?? ""}
            onChange={(event) =>
              push((params) => setParam(params, "type", event.target.value || null))
            }
            className="mt-1 h-9 w-full rounded-md border border-line bg-card px-2 text-sm text-foreground"
          >
            <option value="">Any</option>
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {PROPERTY_TYPE_LABEL[type]}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-muted">
          Min sqft
          <input
            type="number"
            min={0}
            defaultValue={filters.minSqft ?? ""}
            className="mt-1 h-9 w-full rounded-md border border-line bg-card px-2 text-sm text-foreground"
            onBlur={(event) =>
              push((params) =>
                setParam(params, "minSqft", event.target.value || null),
              )
            }
          />
        </label>
        <label className="text-xs font-medium text-muted">
          Max sqft
          <input
            type="number"
            min={0}
            defaultValue={filters.maxSqft ?? ""}
            className="mt-1 h-9 w-full rounded-md border border-line bg-card px-2 text-sm text-foreground"
            onBlur={(event) =>
              push((params) =>
                setParam(params, "maxSqft", event.target.value || null),
              )
            }
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          <span className="font-semibold text-foreground">{resultCount}</span>{" "}
          homes
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={sort}
            onChange={(event) =>
              push((params) => {
                const value = event.target.value;
                if (value === "newest") params.delete("sort");
                else params.set("sort", value);
              })
            }
            className="h-9 rounded-md border border-line bg-card px-2 text-sm"
            aria-label="Sort listings"
          >
            {SORT_KEYS.map((key) => (
              <option key={key} value={key}>
                {SORT_LABEL[key]}
              </option>
            ))}
          </select>
          <div className="inline-flex rounded-md border border-line bg-card p-0.5 text-xs font-semibold">
            <button
              type="button"
              className={`rounded px-2.5 py-1.5 ${view === "cards" ? "bg-accent text-white" : "text-muted"}`}
              onClick={() =>
                push((params) => {
                  params.delete("view");
                })
              }
            >
              Cards
            </button>
            <button
              type="button"
              className={`rounded px-2.5 py-1.5 ${view === "list" ? "bg-accent text-white" : "text-muted"}`}
              onClick={() =>
                push((params) => {
                  params.set("view", "list");
                })
              }
            >
              List
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { getListing, listListings } from "@/data/listings-repository";
import { loadSavedIds } from "@/data/saved-homes";
import { ListingResults } from "@/ui/ListingResults";
import { EmptyState } from "@/ui/EmptyState";
import { CompareBar } from "@/ui/CompareBar";

export default function SavedPage() {
  const [ids, setIds] = useState<string[] | null>(null);

  useEffect(() => {
    setIds(loadSavedIds());
  }, []);

  if (ids === null) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <p className="text-sm text-muted">Loading saved homes…</p>
      </main>
    );
  }

  const listings = ids
    .map((id) => getListing(id))
    .filter((item) => item != null);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-extrabold tracking-tight">Saved homes</h1>
      <p className="mt-1 text-sm text-muted">
        Hearts stay in this browser. {listListings().length} seeded listings to
        choose from.
      </p>
      <div className="mt-6 pb-20">
        {listings.length === 0 ? (
          <EmptyState
            title="No saved homes yet"
            body="Open a listing and tap the heart, or use the heart on a card."
            href="/"
            hrefLabel="Browse homes"
          />
        ) : (
          <ListingResults listings={listings} view="cards" />
        )}
      </div>
      <CompareBar />
    </main>
  );
}

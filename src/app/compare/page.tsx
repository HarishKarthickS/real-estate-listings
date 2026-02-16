"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getListing } from "@/data/listings-repository";
import { clearCompare, loadCompareIds, toggleCompare } from "@/data/compare-slots";
import {
  formatInr,
  formatListedOn,
  formatOpenHouse,
  PROPERTY_TYPE_LABEL,
  type Listing,
} from "@/domain/listing";
import { EmptyState } from "@/ui/EmptyState";

const ROWS: { label: string; value: (listing: Listing) => string }[] = [
  { label: "Price", value: (l) => formatInr(l.price) },
  { label: "Address", value: (l) => l.address },
  { label: "Area", value: (l) => `${l.area}, ${l.city}` },
  { label: "Type", value: (l) => PROPERTY_TYPE_LABEL[l.type] },
  { label: "Beds", value: (l) => String(l.beds) },
  { label: "Baths", value: (l) => String(l.baths) },
  { label: "Sqft", value: (l) => l.sqft.toLocaleString("en-IN") },
  { label: "Year built", value: (l) => String(l.yearBuilt) },
  { label: "Lot", value: (l) => (l.lotSqft ? `${l.lotSqft.toLocaleString("en-IN")} sqft` : "—") },
  { label: "Parking", value: (l) => l.parking },
  { label: "Listed", value: (l) => formatListedOn(l.listedOn) },
  {
    label: "Open house",
    value: (l) =>
      l.openHouses[0] ? formatOpenHouse(l.openHouses[0]) : "None scheduled",
  },
  { label: "Agent", value: (l) => l.agent.name },
];

export default function ComparePage() {
  const [ids, setIds] = useState<string[] | null>(null);

  useEffect(() => {
    setIds(loadCompareIds());
  }, []);

  if (ids === null) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <p className="text-sm text-muted">Loading compare tray…</p>
      </main>
    );
  }

  const left = ids[0] ? getListing(ids[0]) : undefined;
  const right = ids[1] ? getListing(ids[1]) : undefined;

  if (!left || !right) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-extrabold tracking-tight">Compare</h1>
        <div className="mt-6">
          <EmptyState
            title="Pick two homes"
            body="Use Compare on listing cards until the tray has two addresses, then open this page."
            href="/"
            hrefLabel="Browse homes"
          />
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Compare</h1>
          <p className="mt-1 text-sm text-muted">
            Side by side facts for two listings stored in this browser.
          </p>
        </div>
        <button
          type="button"
          className="text-sm font-medium text-muted hover:text-accent"
          onClick={() => {
            clearCompare();
            setIds([]);
          }}
        >
          Clear pair
        </button>
      </div>
      <div className="mt-6 overflow-x-auto rounded-xl border border-line bg-card">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left">
              <th className="w-32 px-4 py-3 text-xs font-bold tracking-wide text-muted uppercase">
                Fact
              </th>
              {[left, right].map((listing) => (
                <th key={listing.id} className="px-4 py-3 align-top">
                  <Link
                    href={`/listings/${listing.id}`}
                    className="font-semibold hover:text-accent"
                  >
                    {listing.area}
                  </Link>
                  <p className="font-normal text-muted">{listing.address}</p>
                  <button
                    type="button"
                    className="mt-2 text-xs font-medium text-accent"
                    onClick={() => setIds(toggleCompare(listing.id))}
                  >
                    Remove
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.label} className="border-b border-line last:border-0">
                <th className="px-4 py-2.5 text-left text-xs font-medium text-muted">
                  {row.label}
                </th>
                <td className="px-4 py-2.5 font-medium">{row.value(left)}</td>
                <td className="px-4 py-2.5 font-medium">{row.value(right)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

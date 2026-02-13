"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getListing } from "@/data/listings-repository";
import { clearCompare, loadCompareIds } from "@/data/compare-slots";
import { formatInr } from "@/domain/listing";

export function CompareBar() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setIds(loadCompareIds());
    sync();
    window.addEventListener("focus", sync);
    const timer = window.setInterval(sync, 800);
    return () => {
      window.removeEventListener("focus", sync);
      window.clearInterval(timer);
    };
  }, []);

  if (ids.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-[min(40rem,calc(100%-1.5rem))] -translate-x-1/2 rounded-xl border border-line bg-card p-3 shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 text-sm">
          <p className="font-semibold">Compare tray</p>
          <p className="truncate text-muted">
            {ids
              .map((id) => getListing(id))
              .filter(Boolean)
              .map((listing) => `${listing!.area} · ${formatInr(listing!.price)}`)
              .join("  vs  ") || "Pick two homes"}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            className="text-xs font-medium text-muted hover:text-foreground"
            onClick={() => {
              clearCompare();
              setIds([]);
            }}
          >
            Clear
          </button>
          <Link
            href="/compare"
            className="rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent-hover"
          >
            Open
          </Link>
        </div>
      </div>
    </div>
  );
}

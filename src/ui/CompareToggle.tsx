"use client";

import { useEffect, useState } from "react";
import { loadCompareIds, toggleCompare } from "@/data/compare-slots";

export function CompareToggle({ listingId }: { listingId: string }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(loadCompareIds().includes(listingId));
  }, [listingId]);

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setOn(toggleCompare(listingId).includes(listingId));
      }}
      className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
        on
          ? "border-accent bg-accent-soft text-accent"
          : "border-line bg-card text-muted hover:border-accent"
      }`}
    >
      {on ? "In compare" : "Compare"}
    </button>
  );
}

"use client";

import { useEffect, useState } from "react";
import { isSaved, toggleSaved } from "@/data/saved-homes";

export function HeartButton({
  listingId,
  compact = false,
}: {
  listingId: string;
  compact?: boolean;
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(isSaved(listingId));
  }, [listingId]);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? "Unsave home" : "Save home"}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setSaved(toggleSaved(listingId).includes(listingId));
      }}
      className={
        compact
          ? `inline-flex h-9 w-9 items-center justify-center rounded-full border bg-card/90 text-lg ${
              saved
                ? "border-accent text-accent"
                : "border-line text-muted hover:text-accent"
            }`
          : `inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold ${
              saved
                ? "border-accent bg-accent-soft text-accent"
                : "border-line bg-card text-foreground hover:border-accent"
            }`
      }
    >
      <span aria-hidden>{saved ? "♥" : "♡"}</span>
      {compact ? null : <span>{saved ? "Saved" : "Save"}</span>}
    </button>
  );
}

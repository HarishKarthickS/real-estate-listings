"use client";

import { useState } from "react";
import { photoGradient, type ListingPhoto } from "@/domain/listing";

export function PhotoGallery({ photos }: { photos: ListingPhoto[] }) {
  const [index, setIndex] = useState(0);
  const current = photos[index] ?? photos[0];
  if (!current) return null;

  return (
    <div>
      <div
        className="relative h-72 w-full overflow-hidden rounded-xl sm:h-96"
        style={{ background: photoGradient(current.tone) }}
      >
        <p className="absolute bottom-3 left-3 rounded bg-black/40 px-2 py-1 text-sm font-medium text-white">
          {current.label}
        </p>
        {photos.length > 1 ? (
          <>
            <button
              type="button"
              className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-card/90 px-3 py-1 text-sm font-bold"
              onClick={() =>
                setIndex((value) => (value - 1 + photos.length) % photos.length)
              }
              aria-label="Previous photo"
            >
              ‹
            </button>
            <button
              type="button"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-card/90 px-3 py-1 text-sm font-bold"
              onClick={() => setIndex((value) => (value + 1) % photos.length)}
              aria-label="Next photo"
            >
              ›
            </button>
          </>
        ) : null}
      </div>
      {photos.length > 1 ? (
        <div className="mt-2 flex gap-2 overflow-x-auto">
          {photos.map((photo, i) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`h-14 w-20 shrink-0 rounded-md border-2 ${
                i === index ? "border-accent" : "border-transparent"
              }`}
              style={{ background: photoGradient(photo.tone) }}
              aria-label={photo.label}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

import Link from "next/link";
import {
  formatInr,
  formatOpenHouse,
  photoGradient,
  PROPERTY_TYPE_LABEL,
  type Listing,
} from "@/domain/listing";
import { HeartButton } from "@/ui/HeartButton";
import { CompareToggle } from "@/ui/CompareToggle";

function Cover({ listing }: { listing: Listing }) {
  const photo = listing.photos[0];
  return (
    <div
      className="relative h-44 w-full"
      style={{ background: photo ? photoGradient(photo.tone) : "#1b3a5c" }}
    >
      <span className="absolute bottom-2 left-2 rounded bg-black/45 px-2 py-0.5 text-[11px] font-medium text-white">
        {PROPERTY_TYPE_LABEL[listing.type]}
      </span>
      {listing.openHouses[0] ? (
        <span className="absolute top-2 left-2 rounded bg-accent px-2 py-0.5 text-[11px] font-semibold text-white">
          Open house {formatOpenHouse(listing.openHouses[0]).split(",")[0]}
        </span>
      ) : null}
      <div className="absolute top-2 right-2">
        <HeartButton listingId={listing.id} compact />
      </div>
    </div>
  );
}

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="overflow-hidden rounded-xl border border-line bg-card shadow-sm">
      <Link href={`/listings/${listing.id}`}>
        <Cover listing={listing} />
      </Link>
      <div className="space-y-2 p-3">
        <p className="text-lg font-extrabold tracking-tight">
          {formatInr(listing.price)}
        </p>
        <p className="text-sm font-medium">
          {listing.beds} bd · {listing.baths} ba · {listing.sqft.toLocaleString("en-IN")}{" "}
          sqft
        </p>
        <Link
          href={`/listings/${listing.id}`}
          className="block text-sm text-muted hover:text-accent"
        >
          {listing.address}
          <br />
          {listing.area}, {listing.city} {listing.pin}
        </Link>
        <div className="flex items-center justify-between pt-1">
          <CompareToggle listingId={listing.id} />
          <Link
            href={`/listings/${listing.id}`}
            className="text-xs font-semibold text-accent hover:text-accent-hover"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ListingRow({ listing }: { listing: Listing }) {
  const photo = listing.photos[0];
  return (
    <article className="flex gap-3 rounded-xl border border-line bg-card p-3">
      <Link
        href={`/listings/${listing.id}`}
        className="h-24 w-36 shrink-0 rounded-md"
        style={{ background: photo ? photoGradient(photo.tone) : "#1b3a5c" }}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-base font-extrabold">{formatInr(listing.price)}</p>
            <p className="text-sm">
              {listing.beds} bd · {listing.baths} ba ·{" "}
              {listing.sqft.toLocaleString("en-IN")} sqft ·{" "}
              {PROPERTY_TYPE_LABEL[listing.type]}
            </p>
            <p className="truncate text-sm text-muted">
              {listing.address}, {listing.area}, {listing.city}
            </p>
          </div>
          <HeartButton listingId={listing.id} compact />
        </div>
        <div className="mt-2 flex items-center gap-2">
          <CompareToggle listingId={listing.id} />
          {listing.openHouses[0] ? (
            <span className="text-[11px] font-semibold text-accent">
              Open house
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ListingResults({
  listings,
  view,
}: {
  listings: Listing[];
  view: "cards" | "list";
}) {
  if (view === "list") {
    return (
      <div className="space-y-2">
        {listings.map((listing) => (
          <ListingRow key={listing.id} listing={listing} />
        ))}
      </div>
    );
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  );
}

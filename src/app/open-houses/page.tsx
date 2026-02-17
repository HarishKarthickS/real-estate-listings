import Link from "next/link";
import { listOpenHouses } from "@/data/listings-repository";
import { formatInr, formatOpenHouse } from "@/domain/listing";
import { EmptyState } from "@/ui/EmptyState";

export default function OpenHousesPage() {
  const rows = listOpenHouses();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-extrabold tracking-tight">Open houses</h1>
      <p className="mt-1 text-sm text-muted">
        Seeded weekend times. No calendar sync — these are printed on the listing.
      </p>
      <div className="mt-6">
        {rows.length === 0 ? (
          <EmptyState
            title="No open houses on the board"
            body="Check individual listings; some sellers skipped a public window."
            href="/"
            hrefLabel="Browse homes"
          />
        ) : (
          <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-card">
            {rows.map(({ listing, slot }) => (
              <li key={`${listing.id}-${slot.startsAt}`}>
                <Link
                  href={`/listings/${listing.id}`}
                  className="flex flex-col gap-1 px-4 py-3 hover:bg-accent-soft sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-semibold">{listing.address}</p>
                    <p className="text-sm text-muted">
                      {listing.area}, {listing.city} · {formatInr(listing.price)}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-accent">
                    {formatOpenHouse(slot)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { getListing } from "@/data/listings-repository";
import {
  formatInr,
  formatListedOn,
  formatOpenHouse,
  PROPERTY_TYPE_LABEL,
} from "@/domain/listing";
import { PhotoGallery } from "@/ui/PhotoGallery";
import { HeartButton } from "@/ui/HeartButton";
import { CompareToggle } from "@/ui/CompareToggle";
import { ContactForm } from "@/ui/ContactForm";
import { CompareBar } from "@/ui/CompareBar";

export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = getListing(id);
  if (!listing) notFound();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <p className="text-sm text-muted">
        <Link href="/" className="hover:text-accent">
          Homes
        </Link>
        <span className="mx-1.5">/</span>
        {listing.area}
      </p>
      <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <PhotoGallery photos={listing.photos} />
          <div className="mt-5 flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-3xl font-extrabold tracking-tight">
                {formatInr(listing.price)}
              </p>
              <p className="mt-1 text-sm font-medium">
                {listing.beds} bd · {listing.baths} ba ·{" "}
                {listing.sqft.toLocaleString("en-IN")} sqft
              </p>
              <p className="mt-1 text-muted">
                {listing.address}, {listing.area}, {listing.city} {listing.pin}
              </p>
            </div>
            <div className="flex gap-2">
              <HeartButton listingId={listing.id} />
              <CompareToggle listingId={listing.id} />
            </div>
          </div>
          <p className="mt-6 text-sm leading-7 text-foreground/90">
            {listing.description}
          </p>
          <h2 className="mt-8 text-sm font-bold tracking-wide text-muted uppercase">
            Facts
          </h2>
          <dl className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
            <div className="bg-card px-3 py-3">
              <dt className="text-xs text-muted">Type</dt>
              <dd className="text-sm font-semibold">
                {PROPERTY_TYPE_LABEL[listing.type]}
              </dd>
            </div>
            <div className="bg-card px-3 py-3">
              <dt className="text-xs text-muted">Listed</dt>
              <dd className="text-sm font-semibold">
                {formatListedOn(listing.listedOn)}
              </dd>
            </div>
            {listing.facts.map((fact) => (
              <div key={fact.label} className="bg-card px-3 py-3">
                <dt className="text-xs text-muted">{fact.label}</dt>
                <dd className="text-sm font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
          {listing.openHouses.length > 0 ? (
            <section className="mt-8">
              <h2 className="text-sm font-bold tracking-wide text-muted uppercase">
                Open houses
              </h2>
              <ul className="mt-3 space-y-2">
                {listing.openHouses.map((slot) => (
                  <li
                    key={slot.startsAt}
                    className="rounded-lg border border-accent-soft bg-accent-soft px-3 py-2 text-sm font-medium text-accent"
                  >
                    {formatOpenHouse(slot)}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <section className="mt-8 rounded-xl border border-line bg-card p-4">
            <h2 className="text-sm font-bold tracking-wide text-muted uppercase">
              Listing agent
            </h2>
            <p className="mt-2 text-base font-semibold">{listing.agent.name}</p>
            <p className="text-sm text-muted">
              {listing.agent.firm} · {listing.agent.phone}
            </p>
            <p className="mt-3 text-sm leading-6">{listing.agent.blurb}</p>
          </section>
        </div>
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <ContactForm listingId={listing.id} agentName={listing.agent.name} />
        </aside>
      </div>
      <CompareBar />
    </main>
  );
}

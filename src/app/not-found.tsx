import { EmptyState } from "@/ui/EmptyState";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <EmptyState
        title="Listing not found"
        body="That home is not in the seed catalog. It may have been a bad link."
        href="/"
        hrefLabel="Browse homes"
      />
    </main>
  );
}

"use client";

import { EmptyState } from "@/ui/EmptyState";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <EmptyState
        title="Something went wrong"
        body="Reload this view, or go back to the listing search."
        href="/"
        hrefLabel="Back to homes"
      />
      <p className="mt-4 text-center">
        <button
          type="button"
          className="text-sm font-semibold text-accent hover:text-accent-hover"
          onClick={() => reset()}
        >
          Try again
        </button>
      </p>
    </main>
  );
}

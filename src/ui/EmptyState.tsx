import Link from "next/link";

export function EmptyState({
  title,
  body,
  href,
  hrefLabel,
}: {
  title: string;
  body: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="rounded-xl border border-dashed border-line bg-card px-6 py-14 text-center">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">{body}</p>
      {href && hrefLabel ? (
        <p className="mt-5">
          <Link
            href={href}
            className="inline-flex rounded-md bg-accent px-3.5 py-2 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            {hrefLabel}
          </Link>
        </p>
      ) : null}
    </div>
  );
}

import Link from "next/link";

const links = [
  { href: "/", label: "Buy" },
  { href: "/open-houses", label: "Open houses" },
  { href: "/saved", label: "Saved" },
  { href: "/compare", label: "Compare" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="text-lg font-extrabold tracking-tight">Lotline</span>
          <span className="hidden text-xs font-medium text-muted sm:inline">
            Homes for sale
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-2.5 py-1.5 text-foreground/80 hover:bg-accent-soft hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>Lotline lists seeded homes only. No paid map tiles, no live MLS.</p>
        <p>Local browser storage for saves, compare, and inquiries.</p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex min-h-full max-w-5xl flex-col justify-center px-6 py-24">
      <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
        Lotline
      </p>
      <h1 className="mt-3 max-w-xl text-4xl font-extrabold tracking-tight">
        Homes for sale across Bangalore, Chennai, and Mumbai.
      </h1>
      <p className="mt-4 max-w-lg text-muted">
        Search by neighborhood, then narrow by price, beds, baths, type, and
        square footage.
      </p>
    </main>
  );
}

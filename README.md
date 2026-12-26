# Lotline

Local **homes-for-sale** browser for Bengaluru, Chennai, and Mumbai. Inventory is seeded; saved homes, comparisons, and inquiry confirmations stay in `localStorage`.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## What you can do

- Search by area, address, or PIN; jump with neighborhood chips (no paid map API)
- Filter by min/max price, beds, baths, property type, min/max sqft
- Sort by newest, price low–high, or high–low
- Switch **cards** vs **list**
- Open a listing: gallery, facts, agent blurb, open-house times, heart, compare
- **Saved homes** from the heart control
- **Compare** two listings side by side (tray at the bottom of browse)
- **Contact** the agent — confirmation is local only, nothing is emailed
- Hit empty states: filters that match nothing, empty saved, compare with fewer than two homes, unknown listing URL

## Seed notes

Sixteen listings on purpose so filters bite: 1-bed condos under ₹1 Cr, 5-bed villas, townhouses, and a Bandra cottage that needs work. Several homes have weekend open houses in September 2026.

## Screenshot

![Lotline browse view](docs/screenshot.png)

## Stack

Next.js + TypeScript. Code is split into `src/domain`, `src/data`, and `src/ui`.

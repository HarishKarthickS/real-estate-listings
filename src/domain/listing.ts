export const PROPERTY_TYPES = [
  "house",
  "condo",
  "townhouse",
  "apartment",
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const PROPERTY_TYPE_LABEL: Record<PropertyType, string> = {
  house: "Independent house",
  condo: "Condo",
  townhouse: "Townhouse",
  apartment: "Apartment",
};

export type PhotoTone =
  | "dusk"
  | "lime"
  | "sand"
  | "slate"
  | "rose"
  | "teal"
  | "clay"
  | "navy";

export type ListingPhoto = {
  id: string;
  label: string;
  tone: PhotoTone;
};

export type Agent = {
  name: string;
  firm: string;
  phone: string;
  blurb: string;
};

export type OpenHouse = {
  startsAt: string;
  endsAt: string;
};

export type Listing = {
  id: string;
  address: string;
  area: string;
  city: string;
  state: string;
  pin: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  type: PropertyType;
  listedOn: string;
  yearBuilt: number;
  lotSqft: number | null;
  parking: string;
  description: string;
  facts: { label: string; value: string }[];
  photos: ListingPhoto[];
  agent: Agent;
  openHouses: OpenHouse[];
};

export function formatInr(amount: number): string {
  if (amount >= 10_000_000) {
    const cr = amount / 10_000_000;
    const text = cr >= 10 ? cr.toFixed(1) : cr.toFixed(2);
    return `₹${text.replace(/\.00$/, "")} Cr`;
  }
  if (amount >= 100_000) {
    const lakhs = amount / 100_000;
    const text = Number.isInteger(lakhs) ? String(lakhs) : lakhs.toFixed(1);
    return `₹${text} Lakh`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatListedOn(isoDate: string): string {
  const date = new Date(`${isoDate}T12:00:00+05:30`);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatOpenHouse(slot: OpenHouse): string {
  const start = new Date(slot.startsAt);
  const end = new Date(slot.endsAt);
  const day = start.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  const startTime = start.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  });
  const endTime = end.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  });
  return `${day}, ${startTime}–${endTime}`;
}

export function photoGradient(tone: PhotoTone): string {
  const map: Record<PhotoTone, string> = {
    dusk: "linear-gradient(155deg, #1b3a5c 0%, #c4a574 100%)",
    lime: "linear-gradient(155deg, #355c3a 0%, #d5c48a 100%)",
    sand: "linear-gradient(155deg, #8a6a4a 0%, #ead7b8 100%)",
    slate: "linear-gradient(155deg, #3d4a5c 0%, #b8c4d4 100%)",
    rose: "linear-gradient(155deg, #6b3a45 0%, #e2c1b4 100%)",
    teal: "linear-gradient(155deg, #1d4d4a 0%, #9fd0c8 100%)",
    clay: "linear-gradient(155deg, #7a4a32 0%, #d9b89a 100%)",
    navy: "linear-gradient(155deg, #14233a 0%, #6f8fb8 100%)",
  };
  return map[tone];
}

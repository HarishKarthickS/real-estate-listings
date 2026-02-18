export type Inquiry = {
  listingId: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  sentAt: string;
};

const STORAGE_KEY = "lotline.inquiries";

export function saveInquiry(inquiry: Inquiry): void {
  if (typeof window === "undefined") return;
  const existing = loadInquiries();
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([inquiry, ...existing]),
  );
}

export function loadInquiries(): Inquiry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed as Inquiry[];
  } catch {
    return [];
  }
}

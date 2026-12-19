/** Strings that exist in both customer-facing languages. */
export type Localized = { en: string; es: string };
export type Locale = "en" | "es";

export type ServiceCategory = "daily" | "private" | "courses" | "membership" | "artSurf";

/**
 * How a customer books this service today. Mirrors the CURRENT behaviour of
 * the original website — never upgraded to something the business does not do.
 */
export type BookingMethod =
  | "wix" // Wix Bookings calendar on terracottavenao.com
  | "whatsapp" // page says to contact the studio to arrange dates
  | "external" // booked on a partner site (Art & Surf → Shokogi)
  | "unavailable"; // page explicitly says it cannot be booked / not available

export interface Price {
  amount: number | null; // null = not published on the website
  currency: "USD";
  from?: boolean; // "From $105"
  note?: Localized;
}

export interface Policies {
  /** Online booking cutoff in hours before start (website: 3h). */
  onlineCutoffHours?: number;
  /** Free rescheduling until N hours before start. */
  rescheduleHours?: number;
  /** "No-shows or late cancellations are charged 100% of the booking fee." */
  lateCancelFeePercent?: number;
  pickup?: Localized;
  extra?: Localized[];
}

export interface Service {
  slug: string; // app URL slug (ASCII)
  wixSlug?: string; // Wix slug when it differs (e.g. contains "é")
  name: string; // original name, untranslated (brand content)
  category: ServiceCategory;
  kids?: boolean;
  tagline: Localized;
  summary: Localized;
  includes?: Localized[];
  skills?: Localized[];
  durationMinutes?: number; // as shown in the service header
  durationLabel?: Localized; // when a plain minute value would be misleading
  sessions?: number;
  /** Language of instruction (NOT the interface language). Undefined = not stated. */
  teachingLanguage?: "es" | "en";
  ages?: Localized;
  price: Price;
  booking: BookingMethod;
  externalUrl?: string;
  bookingNote?: Localized;
  policies?: Policies;
  /** Wix media ids, first = cover. */
  images: string[];
  /** Recurring times published on the website (Panama local time). */
  publishedSchedule?: { weekday: number; time: string; note?: Localized }[];
  /** Data-quality flags for owner verification (see WEBSITE_AUDIT.md). */
  verify?: string[];
}

export interface Product {
  slug: string;
  name: string;
  category: "decor" | "home" | "kitchen" | "cards";
  images: string[];
  price?: number; // only when verified on the website
  nameFromUrl?: boolean; // name derived from URL slug — owner must verify
}

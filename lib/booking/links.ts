import type { Service } from "@/types/content";
import { studio } from "@/content/site";

const site = () => studio.siteUrl.replace(/\/$/, "");
const wixSlug = (s: Service) => encodeURI(s.wixSlug ?? s.slug);

/** Verified Wix pages for each service (pattern confirmed on /workshops). */
export const servicePageUrl = (s: Service) => `${site()}/service-page/${wixSlug(s)}`;
export const bookingCalendarUrl = (s: Service) => `${site()}/booking-calendar/${wixSlug(s)}`;
export const productPageUrl = (slug: string) => `${site()}/product-page/${slug}`;
export const accountUrl = () => `${site()}/account/my-account`;

export const appUrl = () => (process.env.NEXT_PUBLIC_APP_URL || "https://app.terracottavenao.com").replace(/\/$/, "");
export const shareUrl = (s: Service) => `${appUrl()}/workshops/${s.slug}/`;

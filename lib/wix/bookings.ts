"use client";
/**
 * Live Wix Bookings operations. Every function here talks only to official,
 * documented Wix Headless APIs:
 *  - services.queryServices                      (catalogue)
 *  - availabilityTimeSlots.listAvailabilityTimeSlots (live availability)
 *  - redirects.createRedirectSession({bookingsCheckout}) (Wix-hosted checkout)
 *  - extendedBookings.queryExtendedBookings      (member's own bookings)
 * Nothing is cached as "truth": availability is always re-fetched.
 */
import { getWixClient, persistTokens } from "./client";
import { STUDIO_TZ } from "@/lib/time";
import { appUrl } from "@/lib/booking/links";

export interface LiveSlot {
  serviceId: string;
  start: string; // ISO local (Panama) e.g. 2026-12-20T11:00:00
  end: string;
  bookable: boolean;
  totalCapacity?: number | null;
  remainingCapacity?: number | null;
  eventId?: string | null;
  raw: unknown; // kept to build the checkout redirect exactly as Wix returned it
}

const serviceIdCache = new Map<string, string>();

export async function resolveServiceId(wixSlug: string): Promise<string | null> {
  if (serviceIdCache.has(wixSlug)) return serviceIdCache.get(wixSlug)!;
  const c = await getWixClient();
  const res = await c.services.queryServices().eq("mainSlug.name", wixSlug).limit(1).find();
  const id: string | undefined = res.items?.[0]?._id;
  if (id) serviceIdCache.set(wixSlug, id);
  return id ?? null;
}

export async function liveDescription(wixSlug: string): Promise<string | null> {
  const c = await getWixClient();
  const res = await c.services.queryServices().eq("mainSlug.name", wixSlug).limit(1).find();
  return res.items?.[0]?.description ?? null;
}

export async function listSlots(serviceId: string, fromKey: string, toKey: string): Promise<LiveSlot[]> {
  const c = await getWixClient();
  const res = await c.availabilityTimeSlots.listAvailabilityTimeSlots({
    serviceId,
    fromLocalDate: `${fromKey}T00:00:00`,
    toLocalDate: `${toKey}T23:59:59`,
    timeZone: STUDIO_TZ,
  });
  await persistTokens();
   
  return (res.timeSlots ?? []).map((t: any) => ({
    serviceId,
    start: t.localStartDate,
    end: t.localEndDate,
    bookable: !!t.bookable,
    totalCapacity: t.totalCapacity,
    remainingCapacity: t.remainingCapacity,
    eventId: t.eventInfo?.eventId ?? null,
    raw: t,
  }));
}

/**
 * Creates a Wix-hosted checkout for one slot. The customer pays / confirms on
 * Wix; we only learn the result when they come back and we re-query Wix.
 */
export async function startCheckout(slot: LiveSlot, returnPath: string): Promise<string> {
  const c = await getWixClient();
  const { redirectSession } = await c.redirects.createRedirectSession({
    bookingsCheckout: {
      timezone: STUDIO_TZ,
      slotAvailability: {
        bookable: slot.bookable,
        slot: {
          serviceId: slot.serviceId,
          eventId: slot.eventId ?? undefined,
          startDate: slot.start,
          endDate: slot.end,
          timezone: STUDIO_TZ,
        },
      },
    },
    callbacks: { postFlowUrl: `${appUrl()}${returnPath}`, thankYouPageUrl: `${appUrl()}${returnPath}` },
  });
  await persistTokens();
  return redirectSession.fullUrl as string;
}

export interface MemberBooking {
  id: string;
  serviceName: string;
  start: string;
  end: string;
  participants: number;
  status: string;
  paymentStatus: string;
  canCancel: boolean;
  canReschedule: boolean;
}

export async function myBookings(): Promise<MemberBooking[]> {
  const c = await getWixClient();
  if (!c.auth.loggedIn()) return [];
  const res = await c.extendedBookings.queryExtendedBookings().descending("startDate").limit(50).find();
   
  return (res.items ?? []).map((e: any) => ({
    id: e.booking?._id,
    serviceName: e.booking?.bookedEntity?.title ?? "",
    start: e.booking?.startDate,
    end: e.booking?.endDate,
    participants: e.booking?.totalParticipants ?? 1,
    status: e.booking?.status,
    paymentStatus: e.booking?.paymentStatus,
    canCancel: !!e.allowedActions?.cancel,
    canReschedule: !!e.allowedActions?.reschedule,
  }));
}

/** Wix-hosted login (existing Wix Members accounts — no second account system). */
export async function startLogin(returnPath = "/profile/"): Promise<string> {
  const c = await getWixClient();
  const data = c.auth.generateOAuthData(`${appUrl()}/auth/callback/`, `${appUrl()}${returnPath}`);
  sessionStorage.setItem("tc.oauth", JSON.stringify(data));
  const { authUrl } = await c.auth.getAuthUrl(data);
  return authUrl as string;
}

export async function completeLogin(): Promise<boolean> {
  const c = await getWixClient();
  const saved = sessionStorage.getItem("tc.oauth");
  if (!saved) return false;
  const returned = c.auth.parseFromUrl();
  if (returned.error) return false;
  const tokens = await c.auth.getMemberTokens(returned.code, returned.state, JSON.parse(saved));
  c.auth.setTokens(tokens);
  await persistTokens();
  sessionStorage.removeItem("tc.oauth");
  return true;
}

export async function isLoggedIn(): Promise<boolean> {
  const c = await getWixClient();
  return !!c.auth.loggedIn();
}

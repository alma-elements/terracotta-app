import { z } from "zod";

/** Validates booking-intent parameters coming from URLs (shared links, back nav). */
export const bookingIntentSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/).max(80),
  participants: z.coerce.number().int().min(1).max(20).default(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});
export type BookingIntent = z.infer<typeof bookingIntentSchema>;

export const privateInquirySchema = z.object({
  name: z.string().trim().min(1).max(80),
  workshop: z.string().trim().max(120).optional().default(""),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")),
  time: z.string().regex(/^\d{2}:\d{2}$/).optional().or(z.literal("")),
  people: z.coerce.number().int().min(1).max(60),
  notes: z.string().trim().max(500).optional().default(""),
});
export type PrivateInquiry = z.infer<typeof privateInquirySchema>;

/** Strip characters that could break a prefilled message / URL. */
export const clean = (s: string) => s.replace(/[\u0000-\u001f<>]/g, "").trim();

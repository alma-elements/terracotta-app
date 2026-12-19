import { studio } from "@/content/site";
import type { Locale } from "@/types/content";

export type WhatsAppTopic =
  | "general" | "lastMinute" | "private" | "group" | "activity"
  | "membership" | "pickup" | "existingBooking" | "course" | "unavailable";

const T: Record<WhatsAppTopic, Record<Locale, (x: { name?: string; date?: string }) => string>> = {
  general: { en: () => "Hi Terracotta! I have a question.", es: () => "¡Hola Terracotta! Tengo una pregunta." },
  lastMinute: {
    en: ({ name, date }) => `Hi Terracotta! Online booking is closed — is there still a spot for ${name ?? "a workshop"}${date ? ` on ${date}` : " today"}?`,
    es: ({ name, date }) => `¡Hola Terracotta! La reserva online está cerrada, ¿queda lugar para ${name ?? "un taller"}${date ? ` el ${date}` : " hoy"}?`,
  },
  private: {
    en: ({ name }) => `Hi Terracotta! I'd like to ask about a private workshop${name ? ` (${name})` : ""}.`,
    es: ({ name }) => `¡Hola Terracotta! Quisiera información sobre un taller privado${name ? ` (${name})` : ""}.`,
  },
  group: { en: () => "Hi Terracotta! I'd like to book for a group.", es: () => "¡Hola Terracotta! Quisiera reservar para un grupo." },
  activity: {
    en: ({ name }) => `Hi Terracotta! I have a question about ${name ?? "an activity"}.`,
    es: ({ name }) => `¡Hola Terracotta! Tengo una pregunta sobre ${name ?? "una actividad"}.`,
  },
  membership: { en: () => "Hi Terracotta! I have a question about memberships.", es: () => "¡Hola Terracotta! Tengo una pregunta sobre las membresías." },
  pickup: { en: () => "Hi Terracotta! I'd like to arrange the pickup of my pieces.", es: () => "¡Hola Terracotta! Quisiera coordinar la recogida de mis piezas." },
  existingBooking: {
    en: ({ name, date }) => `Hi Terracotta! I need help with my booking${name ? ` for ${name}` : ""}${date ? ` on ${date}` : ""}.`,
    es: ({ name, date }) => `¡Hola Terracotta! Necesito ayuda con mi reserva${name ? ` de ${name}` : ""}${date ? ` del ${date}` : ""}.`,
  },
  course: {
    en: ({ name }) => `Hi Terracotta! I'd like to arrange dates for the ${name ?? "course"}.`,
    es: ({ name }) => `¡Hola Terracotta! Quisiera acordar fechas para el ${name ?? "curso"}.`,
  },
  unavailable: {
    en: ({ name }) => `Hi Terracotta! Is ${name ?? "this workshop"} available again?`,
    es: ({ name }) => `¡Hola Terracotta! ¿Vuelve a estar disponible ${name ?? "este taller"}?`,
  },
};

/** Opens WhatsApp with a prefilled message. Never sends anything by itself. */
export function whatsappUrl(topic: WhatsAppTopic, locale: Locale, ctx: { name?: string; date?: string } = {}) {
  return `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(T[topic][locale](ctx))}`;
}

export function whatsappMessage(topic: WhatsAppTopic, locale: Locale, ctx: { name?: string; date?: string } = {}) {
  return T[topic][locale](ctx);
}

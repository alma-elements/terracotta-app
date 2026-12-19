"use client";
import { MapPin, Clock3, Phone, Mail, MessageCircle, Navigation } from "lucide-react";
import { TopBar } from "@/components/navigation/TopBar";
import { Instagram } from "@/components/ui/icons";
import { useI18n } from "@/lib/i18n";
import { studio, mapsUrl } from "@/content/site";
import { whatsappUrl } from "@/lib/booking/whatsapp";
export default function ContactPage() {
  const { t, pick, locale } = useI18n();
  const row = "flex min-h-14 items-center gap-4 border-b border-line px-5 py-3 hover:bg-sand-deep";
  return (<><TopBar title={t("pages.contact")} /><main id="main" className="mx-auto w-full max-w-3xl pb-nav">
    <h1 className="px-5 pt-6 text-[1.9rem]">{studio.name}</h1>
    <ul className="mt-4 border-t border-line">
      <li className={row}><MapPin size={20} className="shrink-0 text-clay-soft" aria-hidden /><span>{pick(studio.address)}</span></li>
      <li className={row}><Clock3 size={20} className="shrink-0 text-clay-soft" aria-hidden /><span>{t("common.hoursText")}</span></li>
      <li><a className={row} href={whatsappUrl("general", locale)} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} className="shrink-0 text-clay-soft" aria-hidden />WhatsApp · {studio.phoneDisplay}</a></li>
      <li><a className={row} href={`tel:+${studio.whatsapp}`}><Phone size={20} className="shrink-0 text-clay-soft" aria-hidden />{t("common.callUs")} · {studio.phoneDisplay}</a></li>
      <li><a className={row} href={`mailto:${studio.email}`}><Mail size={20} className="shrink-0 text-clay-soft" aria-hidden />{studio.email}</a></li>
      <li><a className={row} href={studio.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={20} className="shrink-0 text-clay-soft" aria-hidden />{studio.instagramHandle}</a></li>
      <li><a className={row} href={mapsUrl} target="_blank" rel="noopener noreferrer"><Navigation size={20} className="shrink-0 text-clay-soft" aria-hidden />{t("common.directions")} · Google Maps</a></li>
    </ul>
  </main></>);
}

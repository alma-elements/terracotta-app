"use client";
import { useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { TopBar } from "@/components/navigation/TopBar";
import { Hero } from "@/components/ui/Hero";
import { Photo } from "@/components/ui/Photo";
import { ServiceList } from "@/components/workshops/ServiceList";
import { useI18n } from "@/lib/i18n";
import { cards, photos } from "@/content/site";
import { services } from "@/content/services";
import { productPageUrl } from "@/lib/booking/links";
import { whatsappUrl } from "@/lib/booking/whatsapp";
import { track } from "@/lib/analytics";
export default function MembershipsPage() {
  const { t, locale } = useI18n();
  useEffect(() => { track("membership_viewed"); }, []);
  return (<><TopBar title={t("pages.memberships")} /><main id="main" className="mx-auto w-full max-w-3xl pb-nav">
    <Hero id={photos.membership} title="Membership & Gift Cards" alt="" />
    <p className="px-5 py-6 text-center leading-[1.75]">{t("pages.membershipIntro")}</p>
    <ul className="grid grid-cols-2 gap-x-3 gap-y-6 px-5">{cards.map((c) => (
      <li key={c.slug}><a href={productPageUrl(c.slug)} target="_blank" rel="noopener noreferrer" className="block">
        <Photo id={c.image} alt={c.name} ratio={1} sizes="45vw" />
        <p className="mt-2 font-display text-[1.1rem]">{c.name}</p>
        <p className="flex items-center gap-1 text-[0.9rem]">${c.price} <ExternalLink size={13} className="text-muted" aria-hidden /></p>
      </a></li>
    ))}</ul>
    <h2 className="mt-10 px-5 text-[1.5rem]">{t("cat.membership")}</h2>
    <div className="mt-3"><ServiceList items={services.filter((s) => s.category === "membership")} /></div>
    <p className="px-5 pt-6 text-center"><a href={whatsappUrl("membership", locale)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">{t("common.contact")} · WhatsApp</a></p>
  </main></>);
}

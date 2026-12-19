"use client";
import { TopBar } from "@/components/navigation/TopBar";
import { Hero } from "@/components/ui/Hero";
import { ServiceList } from "@/components/workshops/ServiceList";
import { useI18n } from "@/lib/i18n";
import { services } from "@/content/services";
import { photos } from "@/content/site";
export default function ArtSurfPage() {
  const { t } = useI18n();
  return (<><TopBar title={t("pages.artSurf")} /><main id="main" className="mx-auto w-full max-w-3xl pb-nav">
    <Hero id={photos.artSurfHero} title="Art & Surf" alt="" />
    <p className="px-5 py-6 text-center leading-[1.75]">{t("pages.artSurfIntro")}</p>
    <ServiceList items={services.filter((s) => s.category === "artSurf")} />
  </main></>);
}

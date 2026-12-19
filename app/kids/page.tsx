"use client";
import { TopBar } from "@/components/navigation/TopBar";
import { Hero } from "@/components/ui/Hero";
import { ServiceList } from "@/components/workshops/ServiceList";
import { useI18n } from "@/lib/i18n";
import { services } from "@/content/services";
export default function KidsPage() {
  const { t, locale } = useI18n();
  return (<><TopBar title={t("pages.kids")} /><main id="main" className="mx-auto w-full max-w-3xl pb-nav">
    <Hero id="38fce3_2374c1cd60984984b0bf469bc34ac4f9~mv2.jpg" title="Terracotta Kids" alt="" />
    <p className="px-5 py-6 text-center leading-[1.75]">{locale === "es" ? "Terracotta Kids cada domingo a las 11 am, alternando cerámica y botánica. Además: pintura, dibujo, sesiones privadas y Art & Surf Kids." : "Terracotta Kids every Sunday at 11am, alternating ceramics and botanic. Plus painting, drawing, private sessions and Art & Surf Kids."}</p>
    <ServiceList items={services.filter((s) => s.kids)} />
  </main></>);
}

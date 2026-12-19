"use client";
import { TopBar } from "@/components/navigation/TopBar";
import { Hero } from "@/components/ui/Hero";
import { ServiceList } from "@/components/workshops/ServiceList";
import { useI18n } from "@/lib/i18n";
import { services } from "@/content/services";
export default function CoursesPage() {
  const { t } = useI18n();
  return (<><TopBar title={t("pages.courses")} /><main id="main" className="mx-auto w-full max-w-3xl pb-nav">
    <Hero id="38fce3_d438758093da4615997a56a9065ca1b6~mv2.jpg" title={t("pages.courses")} alt="" />
    <p className="px-5 py-6 text-center leading-[1.75]">{t("pages.coursesIntro")}</p>
    <ServiceList items={services.filter((s) => s.category === "courses")} />
  </main></>);
}

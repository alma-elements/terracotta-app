"use client";
import Link from "next/link";
import { TopBar } from "@/components/navigation/TopBar";
import { Photo } from "@/components/ui/Photo";
import { Hero } from "@/components/ui/Hero";
import { useI18n } from "@/lib/i18n";
import { about, photos } from "@/content/site";
export default function AboutPage() {
  const { t, pick } = useI18n();
  return (<><TopBar title={t("pages.about")} /><main id="main" className="mx-auto w-full max-w-3xl pb-nav">
    <Hero id={photos.about[0]!} title="About" alt="" />
    <p className="px-5 pt-6 text-center text-[1.05rem] leading-[1.8]">{pick(about.intro)}</p>
    <p className="px-5 pt-3 text-center leading-[1.8]">{pick(about.nature)}</p>
    {about.pillars.map((p, i) => (
      <section key={p.title} className="mt-10 grid gap-4 px-5 sm:grid-cols-2 sm:items-center">
        <Photo id={photos.about[i + 1]} alt="" ratio={4 / 3} sizes="(min-width: 640px) 360px, 100vw" className={i % 2 ? "sm:order-2" : ""} />
        <div><h2 className="text-[1.8rem]">{p.title}</h2><p className="mt-2 leading-[1.75]">{pick(p.text)}</p></div>
      </section>
    ))}
    <section className="mt-10 px-5"><h2 className="text-[1.6rem]">Playa Venao</h2><p className="mt-2 leading-[1.75]">{pick(about.venao)}</p></section>
    <p className="mt-8 text-center"><Link href="/contact/" className="inline-flex min-h-12 items-center border border-clay px-6">{t("pages.contact")}</Link></p>
  </main></>);
}

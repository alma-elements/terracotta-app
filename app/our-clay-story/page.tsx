"use client";
import Link from "next/link";
import { TopBar } from "@/components/navigation/TopBar";
import { Hero } from "@/components/ui/Hero";
import { Photo } from "@/components/ui/Photo";
import { useI18n } from "@/lib/i18n";
import { clayStory, photos } from "@/content/site";
export default function ClayStoryPage() {
  const { t, pick } = useI18n();
  return (<><TopBar title={t("pages.clayStory")} /><main id="main" className="mx-auto w-full max-w-3xl pb-nav">
    <Hero id={photos.clayStory[0]!} title="Our Clay Story" alt="" />
    <ol className="mt-4">{clayStory.map((step, i) => (
      <li key={i} className="grid grid-cols-[1fr_1.2fr] items-center gap-4 border-b border-line px-5 py-5">
        <Photo id={photos.clayStory[(i + 1) % photos.clayStory.length]} alt="" ratio={1} sizes="40vw" />
        <div><p className="eyebrow">{String(i + 1).padStart(2, "0")}</p><h2 className="text-[1.3rem]">{pick(step.title)}</h2><p className="mt-1 text-[0.95rem] leading-relaxed">{pick(step.text)}</p></div>
      </li>
    ))}</ol>
    <p className="mt-8 text-center"><Link href="/shop/" className="inline-flex min-h-12 items-center border border-clay px-6">{t("pages.seeCatalogue")}</Link></p>
  </main></>);
}

"use client";
import Link from "next/link";
import { Clock3, MessageCircle, Navigation, Info } from "lucide-react";
import { TopBar } from "@/components/navigation/TopBar";
import { Hero } from "@/components/ui/Hero";
import { useI18n } from "@/lib/i18n";
import { openStudio, openStudioIntro, openStudioIntro2, photos, mapsUrl } from "@/content/site";
import { whatsappUrl } from "@/lib/booking/whatsapp";

export default function OpenStudioPage() {
  const { t, pick, locale } = useI18n();
  return (
    <>
      <TopBar title={t("pages.openStudio")} />
      <main id="main" className="mx-auto w-full max-w-3xl pb-nav">
        <Hero id="38fce3_3954e49f01524d8498a9cb9dcb82eba2~mv2.jpg" title="Open Studio" alt="Open Studio at Terracotta Art Studio: painting ceramics with underglaze." />
        <div className="space-y-4 px-5 pt-6 text-center leading-[1.75]">
          <p>{pick(openStudioIntro)}</p>
          <p>{pick(openStudioIntro2)}</p>
        </div>
        <div className="mx-5 mt-6 flex gap-3 bg-sand-deep px-4 py-4 text-[0.95rem]">
          <Clock3 size={19} className="mt-0.5 shrink-0 text-clay-soft" aria-hidden />
          <div><p>{t("pages.walkIns")}</p><p className="text-muted">{t("common.hoursText")}</p></div>
        </div>

        <h2 className="mt-10 px-5 text-center text-[1.8rem]">{locale === "es" ? "Nuestras opciones" : "Our Options"}</h2>
        <nav className="no-scrollbar mt-4 flex gap-2 relative overflow-x-auto px-5" aria-label="Options">
          {openStudio.map((o) => <a key={o.id} href={`#${o.id}`} className="min-h-10 shrink-0 rounded-[var(--radius-pill)] border border-line px-4 py-2 text-sm">{o.title}</a>)}
        </nav>

        {openStudio.map((o, i) => (
          <section key={o.id} id={o.id} className="scroll-mt-20 border-b border-line px-5 py-8">
            <h3 className="text-center text-[1.6rem]">{o.title}</h3>
            <p className="mt-3 text-center leading-[1.7]">{pick(o.intro)}</p>
            <div className="mt-5 space-y-5">
              {o.groups.map((g) => (
                <div key={g.title.en}>
                  <p className="eyebrow mb-1">{pick(g.title)}</p>
                  <dl>{g.rows.map((r) => (
                    <div key={r.label.en} className="flex items-baseline justify-between gap-4 border-b border-dotted border-line py-2.5">
                      <dt>{pick(r.label)}</dt><dd className="font-display text-[1.15rem]">{r.price}</dd>
                    </div>
                  ))}</dl>
                </div>
              ))}
            </div>
            {o.footnotes && <ul className="mt-4 space-y-1 text-[0.82rem] leading-relaxed text-muted">{o.footnotes.map((f) => <li key={f.en}>{pick(f)}</li>)}</ul>}
            <p className="mt-4 flex items-center gap-2 text-[0.9rem]"><Info size={16} className="text-clay-soft" aria-hidden />{t("pages.readyWhen")}: {pick(o.readyIn)}</p>
            {i === 0 && <p className="mt-2 text-[0.85rem] text-muted">{t("pages.glazingRule")}</p>}
          </section>
        ))}

        <div className="grid grid-cols-2 gap-2 px-5 pt-6">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 border border-line"><Navigation size={17} aria-hidden />{t("common.directions")}</a>
          <a href={whatsappUrl("activity", locale, { name: "Open Studio" })} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 border border-line"><MessageCircle size={17} aria-hidden />{t("common.whatsapp")}</a>
        </div>
        <p className="mt-6 text-center"><Link href="/workshops/" className="inline-flex min-h-11 items-center underline underline-offset-4">{t("nav.workshops")}</Link> · <Link href="/memberships/" className="inline-flex min-h-11 items-center underline underline-offset-4">3x / 6x Open Studio</Link></p>
        <p className="sr-only">{photos.openStudio}</p>
      </main>
    </>
  );
}

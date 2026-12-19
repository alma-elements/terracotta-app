"use client";
import Link from "next/link";
import { useState } from "react";
import { TopBar } from "@/components/navigation/TopBar";
import { Hero } from "@/components/ui/Hero";
import { Photo } from "@/components/ui/Photo";
import { Chip } from "@/components/ui/Chip";
import { useI18n } from "@/lib/i18n";
import { products } from "@/content/products";
import { photos } from "@/content/site";
import { whatsappUrl } from "@/lib/booking/whatsapp";

const CATS = ["decor", "kitchen", "home"] as const;

export default function ShopPage() {
  const { t, locale } = useI18n();
  const [cat, setCat] = useState<(typeof CATS)[number]>("decor");
  const list = products.filter((p) => p.category === cat);
  const catImg = { decor: photos.catDecor, kitchen: photos.catKitchen, home: photos.catHome };
  return (
    <>
      <TopBar title={t("pages.shop")} />
      <main id="main" className="mx-auto w-full max-w-3xl pb-nav">
        <Hero id={photos.catalogue} title={t("pages.catalogue")} alt="Handmade ceramic pieces from Terracotta Art Studio's catalog, featuring unique, nature-inspired designs." />
        <p className="px-5 pt-6 text-center leading-[1.75]">{t("pages.shopIntro")}</p>
        <ul className="mt-6 grid grid-cols-3 gap-3 px-5">{CATS.map((c) => (
          <li key={c}><button type="button" onClick={() => setCat(c)} aria-pressed={cat === c} className="block w-full text-left">
            <Photo id={catImg[c]} alt="" ratio={1} sizes="30vw" className={cat === c ? "outline-2 outline-offset-2 outline-clay" : ""} />
            <span className={`mt-1.5 block text-center font-display text-[1.05rem] ${cat === c ? "underline underline-offset-4" : ""}`}>{t(`pages.${c}`)}</span>
          </button></li>
        ))}</ul>
        <div className="no-scrollbar mt-5 flex gap-2 px-5" role="group" aria-label="Category">{CATS.map((c) => <Chip key={c} active={cat === c} onClick={() => setCat(c)}>{t(`pages.${c}`)}</Chip>)}</div>
        <p className="px-5 pt-3 text-[0.78rem] text-muted">{list.length} · {t(`pages.${cat}`)}</p>
        <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-6 px-5 sm:grid-cols-3">{list.map((p) => (
          <li key={p.slug}><Link href={`/shop/${p.slug}/`} className="block">
            <Photo id={p.images[0]} alt={p.name} ratio={1} sizes="(min-width: 640px) 240px, 45vw" />
            <p className="mt-2 font-display text-[1.02rem] leading-snug">{p.name}</p>
            {p.price != null && <p className="text-[0.88rem]">${p.price.toFixed(2)}</p>}
          </Link></li>
        ))}</ul>
        <section className="mx-5 mt-10 border-y border-line py-6 text-center">
          <p>{t("pages.customOrders")}</p>
          <a href={whatsappUrl("activity", locale, { name: locale === "es" ? "un pedido de cerámica" : "a ceramics order" })} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-12 items-center border border-clay px-5">{t("common.whatsapp")}</a>
        </section>
        <p className="mt-6 text-center"><Link href="/memberships/" className="inline-flex min-h-11 items-center underline underline-offset-4">{t("pages.memberships")}</Link></p>
      </main>
    </>
  );
}

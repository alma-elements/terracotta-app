"use client";
import { ExternalLink, MessageCircle } from "lucide-react";
import { TopBar } from "@/components/navigation/TopBar";
import { Gallery } from "@/components/workshops/Gallery";
import { products } from "@/content/products";
import { productPageUrl } from "@/lib/booking/links";
import { whatsappUrl } from "@/lib/booking/whatsapp";
import { useI18n } from "@/lib/i18n";

export function ProductDetail({ slug }: { slug: string }) {
  const p = products.find((x) => x.slug === slug)!;
  const { t, locale } = useI18n();
  return (
    <>
      <TopBar title={t(`pages.${p.category === "cards" ? "shop" : p.category}`)} fallback="/shop/" />
      <main id="main" className="mx-auto w-full max-w-3xl pb-nav">
        <Gallery images={p.images} name={p.name} />
        <div className="px-5 pt-5">
          <p className="eyebrow">{t("pages.catalogue")}</p>
          <h1 className="mt-1 text-[1.9rem]">{p.name}</h1>
          {p.nameFromUrl && <p className="text-[0.78rem] text-muted">({t("pages.nameFromUrl")})</p>}
          {p.price != null && <p className="mt-2 font-display text-[1.4rem]">${p.price.toFixed(2)}</p>}
          <p className="mt-4 leading-[1.7]">{t("pages.shopIntro")}</p>
          <p className="mt-2 text-[0.92rem] text-muted">{t("pages.customOrders")}</p>
          <div className="mt-6 flex flex-col gap-2">
            <a href={productPageUrl(p.slug)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 bg-clay text-sand">{t("pages.viewProduct")} <ExternalLink size={16} aria-hidden /></a>
            <a href={whatsappUrl("activity", locale, { name: p.name })} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 border border-clay"><MessageCircle size={17} aria-hidden />{t("common.whatsapp")}</a>
          </div>
        </div>
      </main>
    </>
  );
}

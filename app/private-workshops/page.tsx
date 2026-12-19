"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { TopBar } from "@/components/navigation/TopBar";
import { Hero } from "@/components/ui/Hero";
import { ServiceList } from "@/components/workshops/ServiceList";
import { useI18n } from "@/lib/i18n";
import { services } from "@/content/services";
import { studio } from "@/content/site";
import { privateInquirySchema, clean } from "@/lib/validation/booking";
import { track } from "@/lib/analytics";

export default function PrivatePage() {
  const { t, locale } = useI18n();
  const list = services.filter((s) => s.category === "private");
  const [err, setErr] = useState<string | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = privateInquirySchema.safeParse(fd);
    if (!r.success) { setErr(r.error.issues[0]?.path[0] === "name" ? t("pages.name") : t("pages.people")); return; }
    setErr(null);
    const d = r.data;
    const lines = locale === "es"
      ? [`¡Hola Terracotta! Me gustaría organizar un taller privado.`, `Nombre: ${clean(d.name)}`, d.workshop && `Taller: ${clean(d.workshop)}`, d.date && `Fecha: ${d.date}`, d.time && `Hora: ${d.time}`, `Personas: ${d.people}`, d.notes && `Notas: ${clean(d.notes)}`]
      : [`Hi Terracotta! I'd like to plan a private workshop.`, `Name: ${clean(d.name)}`, d.workshop && `Workshop: ${clean(d.workshop)}`, d.date && `Date: ${d.date}`, d.time && `Time: ${d.time}`, `People: ${d.people}`, d.notes && `Notes: ${clean(d.notes)}`];
    track("whatsapp_clicked", { topic: "private" });
    window.open(`https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`, "_blank", "noopener");
  }

  const field = "mt-1 min-h-12 w-full border border-line bg-paper px-3 outline-none focus:border-clay";
  return (
    <>
      <TopBar title={t("pages.private")} />
      <main id="main" className="mx-auto w-full max-w-3xl pb-nav">
        <Hero id="38fce3_e1994a7ad17e475bab80b0af1dbfc9f5~mv2.jpg" title={t("pages.private")} alt="" />
        <p className="px-5 py-6 text-center leading-[1.75]">{t("pages.privateIntro")}</p>
        <ServiceList items={list} />
        <section className="mt-10 px-5" aria-labelledby="inq">
          <h2 id="inq" className="text-[1.6rem]">{t("pages.privateInquiry")}</h2>
          <form onSubmit={submit} className="mt-4 space-y-4" noValidate>
            <label className="block">{t("pages.name")} *<input name="name" required autoComplete="name" className={field} /></label>
            <label className="block">{t("pages.preferredWorkshop")}
              <select name="workshop" className={field} defaultValue="">{["", ...list.map((s) => s.name)].map((n) => <option key={n} value={n}>{n || "—"}</option>)}</select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">{t("pages.preferredDate")}<input name="date" type="date" className={field} /></label>
              <label className="block">{t("pages.preferredTime")}<input name="time" type="time" className={field} /></label>
            </div>
            <label className="block">{t("pages.people")} *<input name="people" type="number" inputMode="numeric" min={1} max={60} defaultValue={2} className={field} /></label>
            <label className="block">{t("pages.notes")}<textarea name="notes" rows={3} maxLength={500} className={`${field} py-2`} /></label>
            {err && <p role="alert" className="text-sm text-wine">⚠ {err}</p>}
            <button type="submit" className="flex min-h-12 w-full items-center justify-center gap-2 bg-clay text-sand"><Send size={17} aria-hidden />{t("pages.inquiryWhatsapp")}</button>
            <p className="text-[0.8rem] text-muted">{t("pages.inquiryNote")}</p>
          </form>
        </section>
      </main>
    </>
  );
}

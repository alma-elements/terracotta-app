"use client";
import { TopBar } from "@/components/navigation/TopBar";
import { Disclosure } from "@/components/ui/Disclosure";
import { useI18n } from "@/lib/i18n";
export default function FaqPage() {
  const { t } = useI18n();
  return (<><TopBar title={t("pages.faq")} /><main id="main" className="mx-auto w-full max-w-3xl pb-nav">
    <h1 className="px-5 py-6 text-[1.9rem]">{t("pages.faq")}</h1>
    <div className="border-t border-line">{[1, 2, 3, 4, 5, 6, 7].map((n) => <Disclosure key={n} title={t(`faq.q${n}`)}><p className="leading-[1.75]">{t(`faq.a${n}`)}</p></Disclosure>)}</div>
  </main></>);
}

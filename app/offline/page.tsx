"use client";
import Link from "next/link";
import { WifiOff } from "lucide-react";
import { useI18n } from "@/lib/i18n";
export default function OfflinePage() {
  const { t } = useI18n();
  return <main id="main" className="mx-auto max-w-md px-6 py-20 text-center"><WifiOff size={40} className="mx-auto text-clay-soft" aria-hidden /><h1 className="mt-4 text-[1.8rem]">{t("offline.title")}</h1><p className="mt-3 leading-relaxed">{t("offline.text")}</p><Link href="/" className="mt-6 inline-flex min-h-12 items-center border border-clay px-6">{t("nav.home")}</Link></main>;
}

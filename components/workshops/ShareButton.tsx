"use client";
import { useState } from "react";
import { Share2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
export function ShareButton({ url, title }: { url: string; title: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  async function share() {
    try {
      if (navigator.share) { await navigator.share({ title, url }); return; }
      await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000);
    } catch { /* user cancelled */ }
  }
  return (
    <button type="button" onClick={share} aria-label={t("common.share")} className="flex size-11 items-center justify-center rounded-full bg-sand/90 text-clay">
      <Share2 size={20} strokeWidth={1.4} aria-hidden />
      <span role="status" className="sr-only">{copied ? t("common.shared") : ""}</span>
      {copied && <span className="absolute right-14 top-2 whitespace-nowrap bg-clay px-2 py-1 text-xs text-sand" aria-hidden>{t("common.shared")}</span>}
    </button>
  );
}

"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, User } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { LangSwitch } from "./LangSwitch";
import { useI18n } from "@/lib/i18n";

export function HomeHeader() {
  const { t } = useI18n();
  return (
    <header className="mx-auto flex max-w-3xl items-center justify-between px-4 pb-2" style={{ paddingTop: "calc(var(--safe-top) + 10px)" }}>
      <LangSwitch />
      <Link href="/" aria-label="Terracotta Art Studio — Home" className="flex flex-col items-center">
        <Logo height={50} />
        <span className="sr-only">{t("home.where")}</span>
      </Link>
      <Link href="/profile/" aria-label={t("nav.profile")} className="flex size-11 items-center justify-center text-clay-soft hover:text-clay">
        <User size={22} strokeWidth={1.4} aria-hidden />
      </Link>
    </header>
  );
}

export function TopBar({ title, back = true, fallback = "/" }: { title?: string; back?: boolean; fallback?: string }) {
  const router = useRouter();
  const { t } = useI18n();
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-sand/95 backdrop-blur-md" style={{ paddingTop: "var(--safe-top)" }}>
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-2 px-2">
        {back ? (
          <button type="button" onClick={() => (history.length > 1 ? router.back() : router.push(fallback))} aria-label={t("common.back")}
            className="flex size-11 items-center justify-center text-clay"><ChevronLeft size={26} strokeWidth={1.4} aria-hidden /></button>
        ) : (
          <Link href="/" aria-label="Terracotta — Home" className="pl-2"><Logo height={30} /></Link>
        )}
        <p className="truncate font-display text-[1.2rem]" aria-hidden={!title}>{title}</p>
        <LangSwitch compact />
      </div>
    </header>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CalendarDays, Shapes, Ticket, User } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const TABS = [
  { href: "/", key: "home", icon: Home, match: (p: string) => p === "/" },
  { href: "/calendar/", key: "calendar", icon: CalendarDays, match: (p: string) => p.startsWith("/calendar") },
  { href: "/workshops/", key: "workshops", icon: Shapes, match: (p: string) => p.startsWith("/workshops") || p.startsWith("/book/") },
  { href: "/bookings/", key: "bookings", icon: Ticket, match: (p: string) => p.startsWith("/bookings") },
  { href: "/profile/", key: "profile", icon: User, match: (p: string) => p.startsWith("/profile") || p.startsWith("/settings") },
] as const;

export function BottomNav() {
  const path = usePathname() || "/";
  const { t } = useI18n();
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-sand/95 backdrop-blur-md" style={{ paddingBottom: "var(--safe-bottom)" }}>
      <ul className="mx-auto grid h-[var(--nav-h)] max-w-3xl grid-cols-5">
        {TABS.map(({ href, key, icon: Icon, match }) => {
          const active = match(path);
          return (
            <li key={key}>
              <Link href={href} aria-current={active ? "page" : undefined}
                className={`relative flex h-full flex-col items-center justify-center gap-1 text-[0.7rem] tracking-[0.06em] transition-colors ${active ? "text-clay" : "text-muted hover:text-clay"}`}>
                <Icon size={22} strokeWidth={active ? 1.8 : 1.3} aria-hidden />
                <span>{t(`nav.${key}`)}</span>
                {active && <span className="absolute top-0 h-[2px] w-8 bg-clay" aria-hidden />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

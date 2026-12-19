import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export function SectionTitle({ title, href, linkLabel, as = "h2" }: { title: string; href?: string; linkLabel?: string; as?: "h1" | "h2" }) {
  const H = as;
  return (
    <div className="mb-4 flex items-end justify-between gap-4 px-5">
      <H className="text-[1.6rem] text-clay">{title}</H>
      {href && (
        <Link href={href} className="flex min-h-11 items-center gap-1 text-sm tracking-[0.08em] text-muted hover:text-clay">
          {linkLabel} <ArrowRight size={16} aria-hidden />
        </Link>
      )}
    </div>
  );
}

export function Page({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <main id="main" className={`mx-auto w-full max-w-3xl pb-nav ${className}`}>{children}</main>;
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="space-y-4 px-5 text-[1.02rem] leading-[1.75]">{children}</div>;
}

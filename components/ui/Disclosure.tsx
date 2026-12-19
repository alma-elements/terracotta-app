import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
export function Disclosure({ title, children, defaultOpen }: { title: ReactNode; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="group border-b border-line" open={defaultOpen}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 font-display text-[1.15rem] [&::-webkit-details-marker]:hidden">
        {title}<ChevronDown size={20} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="px-5 pb-5">{children}</div>
    </details>
  );
}

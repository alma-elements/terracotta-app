"use client";
import { useRef, useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { useI18n } from "@/lib/i18n";

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const list = images.length ? images : [undefined];
  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={name}>
      <div ref={ref} className="no-scrollbar snap-x-mandatory flex relative overflow-x-auto" tabIndex={0}
        onScroll={(e) => { const el = e.currentTarget; setI(Math.round(el.scrollLeft / el.clientWidth)); }}>
        {list.map((id, k) => (
          <div key={k} role="group" className="snap-start w-full shrink-0" aria-roledescription="slide" aria-label={t("workshop.gallery", { i: k + 1, n: list.length })}>
            <Photo id={id} alt={k === 0 ? name : ""} ratio={4 / 3.4} priority={k === 0} sizes="(min-width: 768px) 768px, 100vw" />
          </div>
        ))}
      </div>
      {list.length > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5" aria-hidden>
          {list.map((_, k) => <span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? "w-5 bg-sand" : "w-1.5 bg-sand/60"}`} />)}
        </div>
      )}
    </div>
  );
}

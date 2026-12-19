"use client";
import { useState } from "react";
import { wixImage, wixSrcSet } from "@/lib/media";
import { photos } from "@/content/site";

/**
 * Original Terracotta photograph from the Wix media library.
 * Reserves its box (no layout shift), lazy-loads, and falls back to a
 * studio photo if a service has no image of its own.
 */
export function Photo({
  id, alt, ratio = 4 / 3, sizes = "100vw", priority = false, className = "", rounded = false,
}: { id?: string; alt: string; ratio?: number; sizes?: string; priority?: boolean; className?: string; rounded?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const src = id && !failed ? id : photos.workshops;
  return (
    <div className={`relative overflow-hidden bg-sand-deep ${rounded ? "rounded-[var(--radius-soft)]" : ""} ${className}`} style={{ aspectRatio: String(ratio) }}>
      {!loaded && <div className="skeleton absolute inset-0" aria-hidden />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={wixImage(src, 720, 720 / ratio)}
        srcSet={wixSrcSet(src, ratio)}
        sizes={sizes}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        ref={(el) => { if (el?.complete && el.naturalWidth > 0 && !loaded) queueMicrotask(() => setLoaded(true)); }}
        onLoad={() => setLoaded(true)}
        onError={() => { if (!failed) setFailed(true); else setLoaded(true); }}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

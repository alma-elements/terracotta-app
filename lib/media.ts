/**
 * Original photography is served from the Wix media CDN — the same files the
 * owner manages in her Wix Media Manager. Wix resizes/re-encodes on the fly
 * (AVIF/WebP where supported), so no image pipeline or storage is needed.
 */
const BASE = "https://static.wixstatic.com/media/";

export function wixImage(id: string, w: number, h: number, quality = 80): string {
  const name = id.replace(/~mv2/, "");
  return `${BASE}${id}/v1/fill/w_${Math.round(w)},h_${Math.round(h)},al_c,q_${quality},enc_auto/${name}`;
}

/** srcSet for a given aspect ratio (w/h) across mobile → desktop widths. */
export function wixSrcSet(id: string, ratio: number, widths = [360, 540, 720, 1080, 1440]): string {
  return widths.map((w) => `${wixImage(id, w, w / ratio)} ${w}w`).join(", ");
}

export const LOGO_SRC = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/brand/logo.png`;

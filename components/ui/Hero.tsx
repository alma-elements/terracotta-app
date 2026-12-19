import { Photo } from "./Photo";
/** Website-style banner: full-bleed original photo with centred light title. */
export function Hero({ id, title, alt }: { id: string; title: string; alt: string }) {
  return (
    <section className="relative">
      <Photo id={id} alt={alt} ratio={16 / 9} priority sizes="(min-width: 768px) 768px, 100vw" />
      <div className="pointer-events-none absolute inset-0 bg-black/25" aria-hidden />
      <h1 className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 text-center font-display text-[2.1rem] text-white">{title}</h1>
    </section>
  );
}

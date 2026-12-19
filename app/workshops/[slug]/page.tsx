import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, getService } from "@/content/services";
import { wixImage } from "@/lib/media";
import { WorkshopDetail } from "@/components/workshops/WorkshopDetail";

export const dynamicParams = false;
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: s.name,
    description: s.tagline.en,
    openGraph: { title: `${s.name} · Terracotta Art Studio`, description: s.tagline.en, images: s.images[0] ? [wixImage(s.images[0], 1200, 630)] : [] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getService(slug)) notFound();
  return <WorkshopDetail slug={slug} />;
}

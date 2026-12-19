import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, getService } from "@/content/services";
import { BookingFlow } from "@/components/booking/BookingFlow";

export const dynamicParams = false;
export function generateStaticParams() { return services.filter((s) => s.booking === "wix").map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug); return { title: s ? `Book · ${s.name}` : "Book", robots: { index: false } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s || s.booking !== "wix") notFound();
  return <BookingFlow slug={slug} />;
}

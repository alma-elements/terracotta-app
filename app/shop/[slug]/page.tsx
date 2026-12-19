import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/content/products";
import { ProductDetail } from "@/components/shop/ProductDetail";
export const dynamicParams = false;
export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  return { title: p?.name ?? "Shop" };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!products.some((p) => p.slug === slug)) notFound();
  return <ProductDetail slug={slug} />;
}

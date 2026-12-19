"use client";
import type { Service } from "@/types/content";
import { WorkshopRow } from "./WorkshopCard";
export function ServiceList({ items }: { items: Service[] }) {
  return <ul className="border-t border-line">{items.map((s) => <WorkshopRow key={s.slug} s={s} />)}</ul>;
}

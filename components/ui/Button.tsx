import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";
const base = "inline-flex min-h-12 items-center justify-center gap-2 px-6 text-[0.95rem] tracking-[0.06em] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
const styles: Record<Variant, string> = {
  primary: "bg-clay text-sand hover:bg-ink active:bg-ink",
  outline: "border border-clay text-clay hover:bg-clay hover:text-sand",
  ghost: "text-clay underline-offset-4 hover:underline",
};

export function Button({ variant = "primary", className = "", ...p }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button {...p} className={`${base} ${styles[variant]} ${className}`} />;
}

export function LinkButton({ href, variant = "primary", className = "", external, children, ...rest }:
  { href: string; variant?: Variant; className?: string; external?: boolean; children: ReactNode } & Omit<ComponentProps<"a">, "href">) {
  const cls = `${base} ${styles[variant]} ${className}`;
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>{children}</a>;
  return <Link href={href} className={cls} {...rest}>{children}</Link>;
}

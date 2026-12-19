import Link from "next/link";
export default function NotFound() {
  return <main id="main" className="mx-auto max-w-md px-6 py-20 text-center"><h1 className="text-[2rem]">404</h1><p className="mt-2">This page doesn&apos;t exist · Esta página no existe</p><Link href="/" className="mt-6 inline-flex min-h-12 items-center border border-clay px-6">Terracotta</Link></main>;
}

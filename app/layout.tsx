import type { Metadata, Viewport } from "next";
import "./globals.css";
import { withBase } from "@/lib/base";
import { I18nProvider } from "@/lib/i18n";
import { AppChrome } from "@/components/navigation/AppChrome";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://app.terracottavenao.com"),
  title: { default: "Terracotta Art Studio | Playa Venao Panama", template: "%s · Terracotta" },
  description: "Workshops, Open Studio and handmade ceramics at Terracotta Art Studio — a nature-inspired haven for creativity in Playa Venao, Panama.",
  applicationName: "Terracotta",
  manifest: withBase("/manifest.webmanifest"),
  icons: { icon: withBase("/favicon.png"), apple: withBase("/icons/apple-touch-icon.png") },
  ...(process.env.NEXT_PUBLIC_NOINDEX === "1" ? { robots: { index: false, follow: false } } : {}),
  appleWebApp: { capable: true, title: "Terracotta", statusBarStyle: "default" },
  formatDetection: { telephone: false },
  openGraph: {
    title: "Terracotta Art Studio",
    description: "Learn . Create . Connect — Playa Venao, Panama",
    images: ["https://static.wixstatic.com/media/38fce3_fb8b925905a84df0865a57cc627a3666~mv2.jpg/v1/fill/w_1200,h_630,al_c/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ede6e0",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://static.wixstatic.com" crossOrigin="" />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:bg-clay focus:p-3 focus:text-sand">Skip to content</a>
        <I18nProvider>
          {children}
          <AppChrome />
        </I18nProvider>
      </body>
    </html>
  );
}

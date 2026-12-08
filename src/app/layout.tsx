import type { Metadata } from "next";
import { M_PLUS_Rounded_1c, Pixelify_Sans } from "next/font/google";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { TALISMAN_GLYPHS } from "@/components/site/ornaments";
import "./globals.css";

// Pixelify Sans: the game voice (titles, headings, nav, dates, tags).
// M PLUS Rounded 1c: the cozy voice (everything you read at length).
const rounded = M_PLUS_Rounded_1c({ subsets: ["latin"], weight: ["400", "500", "700", "800"], variable: "--font-sans" });
const pixel = Pixelify_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-display" });
// Ma Shan Zheng: brush calligraphy for talisman glyphs only. next/font keeps just
// the Latin subset of CJK fonts, so the talisman characters are requested from
// Google Fonts with `text=`, which returns a few-KB font holding only those glyphs.
const brushFont = `https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&text=${encodeURIComponent(TALISMAN_GLYPHS)}&display=block`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.title}` },
  description: site.description,
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { siteName: site.title, type: "website", images: "/images/kq-mascot.png" },
};

export const viewport = { themeColor: "#100e16" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("font-sans antialiased", rounded.variable, pixel.variable)}>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={brushFont} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

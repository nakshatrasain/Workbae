import type { Metadata, Viewport } from "next";
import { asset } from "@/lib/asset";
import localFont from "next/font/local";
import { site } from "@/content/site";
import { Analytics } from "@/components/Analytics";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces.woff2", style: "normal", weight: "100 900" },
    { path: "./fonts/fraunces-italic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const interTight = localFont({
  src: "./fonts/inter-tight.woff2",
  weight: "100 900",
  variable: "--font-inter-tight",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.seo.title,
  description: site.seo.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.seo.title,
    description: site.seo.description,
    locale: "en_IN",
    images: [{ url: asset("/og.jpg"), width: 1200, height: 630, alt: "Workbae — premium coworking on Tonk Road, Jaipur" }],
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description, images: [asset("/og.jpg")] },
  icons: { icon: [{ url: asset("/icon.svg"), type: "image/svg+xml" }], apple: asset("/apple-icon.png") },
};

export const viewport: Viewport = {
  themeColor: "#161412",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${interTight.variable}`}>
      <body>
        {children}
        <SmoothScroll />
        <Analytics />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/data/site";
import "./globals.css";

const manrope = localFont({ src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", variable: "--font-manrope", display: "swap", weight: "200 800", fallback: ["Arial"] });
const instrument = localFont({ src: [
  { path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
  { path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
], variable: "--font-instrument", display: "swap", fallback: ["Georgia"], adjustFontFallback: "Times New Roman" });

export const metadata: Metadata = {
  title: site.seo.title,
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  applicationName: site.name,
  icons: { icon: "/icon.svg" },
  openGraph: { title: site.seo.title, description: site.seo.description, locale: "en_IN", type: "website", siteName: site.name },
  twitter: { card: "summary", title: site.seo.title, description: site.seo.description },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0B2A6F" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${manrope.variable} ${instrument.variable}`}>{children}</body></html>;
}

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/data/site";
import "./globals.css";

const geist = localFont({ src: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2", variable: "--font-geist", display: "swap", weight: "100 900", fallback: ["Arial"] });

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
  return <html lang="en"><body className={geist.variable}>{children}</body></html>;
}

import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { Cursor } from "@/components/layout/cursor";
import { Navigation } from "@/components/layout/navigation";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";

// Google Fonts only, per the zero-budget/no-external-CDN rule (Part 11).
// General Sans / Satoshi from the design spec are Fontshare fonts, not
// Google Fonts — swapped for their closest free Google Fonts equivalents.
const inter = Inter({ subsets: ["latin"], variable: "--font-general-sans", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-satoshi", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = {
  title: `${site.name} — ${site.title}`,
  description: site.headline,
  metadataBase: new URL(site.url),
  openGraph: {
    title: `${site.name} — ${site.title}`,
    description: site.headline,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.title}`,
    description: site.headline,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable}`}>
      <body>
        <SmoothScrollProvider>
          <Cursor />
          <Navigation />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Inter } from "next/font/google";
import { wedding } from "@/data/wedding";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF5EC",
};

export const metadata: Metadata = {
  metadataBase: new URL(wedding.seo.siteUrl),
  title: wedding.seo.title,
  description: wedding.seo.description,
  keywords: [
    `${wedding.couple.bride} and ${wedding.couple.groom}`,
    "Wedding Invitation",
    "E-Invitation",
    wedding.venue.name,
  ],
  openGraph: {
    type: "website",
    title: wedding.seo.title,
    description: wedding.seo.description,
    url: wedding.seo.siteUrl,
    siteName: `${wedding.couple.fullNames} Wedding`,
    images: [
      {
        url: wedding.seo.ogImage,
        width: 1200,
        height: 675,
        alt: `${wedding.couple.fullNames} — Luxury Wedding Invitation`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: wedding.seo.title,
    description: wedding.seo.description,
    images: [wedding.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${greatVibes.variable} h-full`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full bg-ivory text-espresso antialiased selection:bg-champagne/25"
      >
        {children}
      </body>
    </html>
  );
}

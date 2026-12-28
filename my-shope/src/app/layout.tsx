import { Suspense } from "react";
import type { Metadata } from "next";
import { Outfit, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

import WelcomeModal from "@/components/WelcomeModal";
import ScrollRevealObserver from "@/components/ScrollRevealObserver";

export const metadata: Metadata = {
  title: {
    default: "ZV85 Boutique — Your dream piece, sourced.",
    template: "%s | ZV85 Boutique",
  },
  description:
    "Cairo's curated luxury boutique. We buy, sell, and source 100% original Swiss watches, designer bags, and fine jewelry with representative hand-delivery across Egypt.",
  keywords: [
    "ZV85 Boutique",
    "luxury watches Cairo",
    "original designer bags Egypt",
    "Longines Egypt",
    "Furlan Marri",
    "Michael Kors Egypt",
    "luxury sourcing Cairo",
    "certified original watches",
  ],
  openGraph: {
    title: "ZV85 Boutique — Your dream piece, sourced.",
    description:
      "Cairo's curated luxury boutique. 100% original watches, designer bags, and bespoke sourcing.",
    siteName: "ZV85 Boutique",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/550a34b9-9dba-4701-b56b-5eeaa1a907bf/image.webp",
        width: 1200,
        height: 630,
        alt: "ZV85 Boutique — Curated Luxury Pieces",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZV85 Boutique — Your dream piece, sourced.",
    description:
      "Cairo's curated luxury boutique. 100% original watches, designer bags, and bespoke sourcing.",
    images: [
      "https://assets-2-prod.whop.com/public/uploads/2026-09-30/550a34b9-9dba-4701-b56b-5eeaa1a907bf/image.webp",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f6f2ec] text-[#2a201c]">
        <Suspense fallback={null}>
          <ScrollRevealObserver />
        </Suspense>
        {children}
        <WelcomeModal />
      </body>
    </html>
  );
}

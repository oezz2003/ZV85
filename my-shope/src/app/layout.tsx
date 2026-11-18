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

export const metadata: Metadata = {
  title: "ZV85 Boutique — Your dream piece, sourced.",
  description: "We buy, sell, and source watches, bags, and jewelry. 100% original pieces only.",
  icons: {
    icon: "/favicon.ico",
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
        {children}
        <WelcomeModal />
      </body>
    </html>
  );
}

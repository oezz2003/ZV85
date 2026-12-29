"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const KNOWN_CATEGORY_ROUTES: Record<string, string> = {
  WATCHES: "/collections/watches",
  BAGS: "/collections/bags",
  ACCESSORIES: "/collections/accessories",
  JEWELRY: "/collections/jewelry",
};

function formatCategoryLabel(cat: string): string {
  const lower = cat.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function getCategoryHref(cat: string): string {
  const upper = cat.toUpperCase();
  if (KNOWN_CATEGORY_ROUTES[upper]) return KNOWN_CATEGORY_ROUTES[upper];
  return `/collections/all?category=${encodeURIComponent(upper)}`;
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/categories", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setCategories(data);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <header className="border-b border-[#e2d8cb] bg-[#f6f2ec] sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-6">
        <Link
          href="/"
          className="font-display text-lg sm:text-xl tracking-[0.14em] sm:tracking-[0.18em] text-[#2a201c] uppercase no-underline md:text-2xl active font-normal shrink-0"
        >
          ZV85 Boutique
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-5 lg:gap-7 text-sm tracking-wide text-[#5c4738] whitespace-nowrap md:flex">
          <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/brands">
            Shop by Brand
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat}
              className="text-[#5c4738] no-underline hover:text-[#2a201c] transition"
              href={getCategoryHref(cat)}
            >
              {formatCategoryLabel(cat)}
            </Link>
          ))}
          <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/pages/about-us">
            About
          </Link>
          <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/pages/sell-with-us">
            Sell With Us
          </Link>
          <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/pages/affiliate">
            Affiliate
          </Link>
        </nav>

        {/* Mobile Nav toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex size-11 items-center justify-center text-[#2a201c] cursor-pointer"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-[#e2d8cb] bg-[#efe9e0] px-5 py-6 md:hidden flex flex-col gap-4 text-base tracking-wide">
          <Link
            className="text-[#5c4738] no-underline hover:text-[#2a201c] py-2"
            href="/brands"
            onClick={() => setMobileMenuOpen(false)}
          >
            Shop by Brand
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat}
              className="text-[#5c4738] no-underline hover:text-[#2a201c] py-2"
              href={getCategoryHref(cat)}
              onClick={() => setMobileMenuOpen(false)}
            >
              {formatCategoryLabel(cat)}
            </Link>
          ))}
          <Link
            className="text-[#5c4738] no-underline hover:text-[#2a201c] py-2"
            href="/pages/about-us"
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </Link>
          <Link
            className="text-[#5c4738] no-underline hover:text-[#2a201c] py-2"
            href="/pages/sell-with-us"
            onClick={() => setMobileMenuOpen(false)}
          >
            Sell With Us
          </Link>
          <Link
            className="text-[#5c4738] no-underline hover:text-[#2a201c] py-2"
            href="/pages/affiliate"
            onClick={() => setMobileMenuOpen(false)}
          >
            Affiliate
          </Link>
        </div>
      )}
    </header>
  );
}

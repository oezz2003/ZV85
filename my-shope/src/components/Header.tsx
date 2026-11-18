"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-b border-[#e2d8cb] bg-[#f6f2ec] sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-6">
        <Link
          href="/"
          className="font-display text-xl tracking-[0.18em] text-[#2a201c] uppercase no-underline md:text-2xl active font-normal"
        >
          ZV85 Boutique
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 text-sm tracking-wide text-[#5c4738] md:flex">
          <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/collections/all">
            Shop
          </Link>
          <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/collections/watches">
            Watches
          </Link>
          <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/collections/bags">
            Bags
          </Link>
          <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/pages/about-us">
            About
          </Link>
          <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/pages/sell-with-us">
            Sell With Us
          </Link>
          <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/pages/join-marketplace">
            Join Marketplace
          </Link>
          <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/pages/affiliate">
            Affiliate
          </Link>

          <Link
            href="/admin"
            className="text-xs px-2.5 py-1 rounded-card border border-[#e2d8cb] bg-[#efe9e0] hover:border-[#2a201c] transition font-medium text-[#2a201c]"
          >
            Admin
          </Link>
        </nav>

        {/* Mobile Nav toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <Link
            href="/admin"
            className="text-xs px-2 py-1 rounded-card border border-[#e2d8cb] bg-[#efe9e0] text-[#2a201c]"
          >
            Admin
          </Link>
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
            href="/collections/all"
            onClick={() => setMobileMenuOpen(false)}
          >
            Shop
          </Link>
          <Link
            className="text-[#5c4738] no-underline hover:text-[#2a201c] py-2"
            href="/collections/watches"
            onClick={() => setMobileMenuOpen(false)}
          >
            Watches
          </Link>
          <Link
            className="text-[#5c4738] no-underline hover:text-[#2a201c] py-2"
            href="/collections/bags"
            onClick={() => setMobileMenuOpen(false)}
          >
            Bags
          </Link>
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
            href="/pages/join-marketplace"
            onClick={() => setMobileMenuOpen(false)}
          >
            Join Marketplace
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

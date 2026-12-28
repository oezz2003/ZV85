import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#e2d8cb] bg-[#efe9e0]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-6">
        <div>
          <p className="font-display text-2xl tracking-[0.16em] uppercase text-[#2a201c] font-bold">
            ZV85 Boutique
          </p>
          <p className="mt-3 max-w-sm text-sm tracking-[0.18em] text-[#5c4738] uppercase font-semibold">
            Your dream piece, sourced.
          </p>
          <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-[#5c4738]">
            Cairo, Egypt. We buy, sell, and source watches, bags, and jewelry. 100% original pieces only.
          </p>
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] text-[#2a201c] uppercase font-bold">
            Shop
          </p>
          <ul className="mt-4 space-y-3">
            <li>
              <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/collections/watches">
                Watches
              </Link>
            </li>
            <li>
              <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/collections/bags">
                Bags
              </Link>
            </li>
            <li>
              <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/collections/jewelry">
                Jewelry
              </Link>
            </li>
            <li>
              <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/collections/accessories">
                Accessories
              </Link>
            </li>
            <li>
              <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/brands">
                Shop by Brand
              </Link>
            </li>
            <li>
              <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/pages/about-us">
                About
              </Link>
            </li>
            <li>
              <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/pages/sell-with-us">
                Sell With Us
              </Link>
            </li>
            <li>
              <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/pages/affiliate">
                Affiliate Program
              </Link>
            </li>
            <li>
              <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/pages/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] text-[#2a201c] uppercase font-bold">
            Visit
          </p>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href="https://www.instagram.com/zv85.boutique"
                target="_blank"
                rel="noreferrer"
                className="text-[#5c4738] no-underline hover:text-[#2a201c] transition"
              >
                Instagram @zv85.boutique
              </a>
            </li>
            <li>
              <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/policies/shipping-policy">
                Shipping
              </Link>
            </li>
            <li>
              <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/policies/refund-policy">
                Authenticity
              </Link>
            </li>
            <li>
              <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/policies/privacy-policy">
                Privacy
              </Link>
            </li>
            <li>
              <Link className="text-[#5c4738] no-underline hover:text-[#2a201c] transition" href="/policies/terms-of-service">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-8 flex items-center justify-between text-sm text-[#8c7361] md:px-6 border-t border-[#e2d8cb]/60 pt-6">
        <p>© 2026 ZV85 Boutique</p>
      </div>
    </footer>
  );
}

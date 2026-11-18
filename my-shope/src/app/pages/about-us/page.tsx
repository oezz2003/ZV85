import Link from "next/link";
import { ShieldCheck, Compass, Eye, ExternalLink, Sparkles, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FAQS } from "@/data/siteData";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF7F2] text-[#1A1513]">
      <Header />

      <main className="flex-1 py-16 md:py-24 px-6 md:px-12">
        <div className="mx-auto max-w-6xl space-y-24">
          
          {/* Hero Section with expansive rounding and generous breathing room */}
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1fr] items-center">
            <div className="relative">
              <div className="aspect-square w-full rounded-[3rem] overflow-hidden bg-[#F2ECE1] border-2 border-[#E8DFD3] shadow-2xl relative">
                <img
                  src="https://assets-2-prod.whop.com/public/uploads/2026-09-28/f25c8b71-b244-4f7f-ba0f-50082b32dbfc/image.png"
                  alt="Abdelrahman Al-Hashimi"
                  className="size-full object-cover"
                />
                <div className="absolute bottom-6 inset-x-6 p-6 rounded-[2rem] bg-white/95 backdrop-blur-md border border-[#E8DFD3] flex items-center justify-between shadow-xl">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-[#1A1513]">Abdelrahman Al-Hashimi</h3>
                    <p className="text-xs text-[#A39084] uppercase tracking-widest font-bold mt-0.5">Founder &amp; Head Sourcer</p>
                  </div>
                  <span className="text-xs font-bold px-4 py-1.5 rounded-full bg-[#C5EEF2] border border-[#9CDAE1] text-[#1A1513]">
                    Cairo Boutique
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#C5EEF2] border border-[#9CDAE1] text-xs font-bold tracking-[0.25em] text-[#1A1513] uppercase shadow-sm">
                <Sparkles className="size-4 text-[#1A1513]" />
                <span>The Story of ZV85</span>
              </div>
              <h1 className="font-display text-4xl md:text-6xl font-extrabold tracking-tight text-[#1A1513] leading-[1.12]">
                Authentic Horology &amp; Curated Luxury Sourced from Cairo.
              </h1>
              <p className="text-lg text-[#6E5D53] leading-relaxed">
                Founded by Abdelrahman Al-Hashimi, <strong>ZV85 Boutique</strong> was established to set an absolute standard of authenticity in Egypt. In an industry crowded with anonymous feeds and gray claims, we stand by every piece physically.
              </p>
              <p className="text-lg text-[#6E5D53] leading-relaxed">
                Every timepiece, designer bag, and jewel listed on this site is hand-selected, verified in our Cairo showroom, and guaranteed 100% original.
              </p>
              <div className="pt-2">
                <a
                  href="https://www.instagram.com/zv85.boutique"
                  target="_blank"
                  rel="noreferrer"
                  className="luxury-btn-primary"
                >
                  <span>Connect with us on Instagram</span>
                  <ExternalLink className="size-4 text-[#C5EEF2]" />
                </a>
              </div>
            </div>
          </div>

          {/* 3 Pillars / Standards with rounded-3xl and generous padding */}
          <div className="space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold tracking-[0.25em] text-[#A39084] uppercase">Uncompromising Standards</span>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#1A1513]">The ZV85 Code</h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="p-10 rounded-[2.5rem] bg-white border-2 border-[#E8DFD3] space-y-5 shadow-sm hover:border-[#9CDAE1] transition duration-400">
                <div className="size-16 rounded-2xl bg-[#C5EEF2] border border-[#9CDAE1] flex items-center justify-center text-[#1A1513] shadow-sm">
                  <ShieldCheck className="size-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#1A1513]">
                  Zero Replica Tolerance
                </h3>
                <p className="text-sm text-[#6E5D53] leading-relaxed">
                  Every watch movement, hallmark, engraving, and leather stitch is authenticated by master horologists before listing.
                </p>
              </div>

              <div className="p-10 rounded-[2.5rem] bg-white border-2 border-[#E8DFD3] space-y-5 shadow-sm hover:border-[#9CDAE1] transition duration-400">
                <div className="size-16 rounded-2xl bg-[#C5EEF2] border border-[#9CDAE1] flex items-center justify-center text-[#1A1513] shadow-sm">
                  <Compass className="size-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#1A1513]">
                  Bespoke Sourcing Desk
                </h3>
                <p className="text-sm text-[#6E5D53] leading-relaxed">
                  Looking for a discontinued reference or specific leather colorway? We leverage regional and international collector networks to locate it.
                </p>
              </div>

              <div className="p-10 rounded-[2.5rem] bg-white border-2 border-[#E8DFD3] space-y-5 shadow-sm hover:border-[#9CDAE1] transition duration-400">
                <div className="size-16 rounded-2xl bg-[#C5EEF2] border border-[#9CDAE1] flex items-center justify-center text-[#1A1513] shadow-sm">
                  <Eye className="size-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#1A1513]">
                  High-Fidelity Honesty
                </h3>
                <p className="text-sm text-[#6E5D53] leading-relaxed">
                  All photographs are taken of the exact physical inventory piece. No stock images, no deceptive digital editing.
                </p>
              </div>
            </div>
          </div>

          {/* Sourcing Timeline with expansive padding */}
          <div className="p-10 md:p-16 rounded-[3rem] bg-[#F2ECE1] border-2 border-[#E8DFD3] space-y-10 shadow-sm">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#1A1513] text-center md:text-left">
              The Journey of a Curated Piece
            </h2>
            <div className="grid gap-8 md:grid-cols-4">
              <div className="space-y-3">
                <span className="font-display text-3xl font-bold text-[#1A1513] block">01</span>
                <h4 className="font-bold text-base text-[#1A1513]">Wishlist &amp; Reference</h4>
                <p className="text-xs text-[#6E5D53] leading-relaxed">You submit your target reference, dial type, or leather specs.</p>
              </div>
              <div className="space-y-3">
                <span className="font-display text-3xl font-bold text-[#1A1513] block">02</span>
                <h4 className="font-bold text-base text-[#1A1513]">Sourcing &amp; Vetting</h4>
                <p className="text-xs text-[#6E5D53] leading-relaxed">We locate the piece through verified private collections and inspect provenance.</p>
              </div>
              <div className="space-y-3">
                <span className="font-display text-3xl font-bold text-[#1A1513] block">03</span>
                <h4 className="font-bold text-base text-[#1A1513]">VIP Macro Preview</h4>
                <p className="text-xs text-[#6E5D53] leading-relaxed">High-definition photos and video inspection reports shared before checkout.</p>
              </div>
              <div className="space-y-3">
                <span className="font-display text-3xl font-bold text-[#1A1513] block">04</span>
                <h4 className="font-bold text-base text-[#1A1513]">Discreet Delivery</h4>
                <p className="text-xs text-[#6E5D53] leading-relaxed">Hand-delivered in Cairo or insured courier dispatch across Egypt.</p>
              </div>
            </div>
          </div>

          {/* Interactive FAQ Details */}
          <div className="space-y-8 max-w-4xl mx-auto">
            <div className="text-center space-y-3">
              <span className="text-xs font-bold tracking-[0.25em] text-[#A39084] uppercase">Common Inquiries</span>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#1A1513]">Frequently Asked Questions</h2>
            </div>

            <div className="divide-y divide-[#E8DFD3] border-y-2 border-[#E8DFD3]">
              {FAQS.map((faq, i) => (
                <details key={i} className="group py-7">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-bold text-[#1A1513] hover:text-[#6E5D53] transition">
                    <span>{faq.question}</span>
                    <span className="size-9 rounded-full bg-[#F2ECE1] border border-[#E8DFD3] flex items-center justify-center text-[#1A1513] font-bold text-lg transition group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-base text-[#6E5D53] leading-relaxed max-w-3xl">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Footer Callout */}
          <div className="rounded-[3rem] bg-[#1A1513] text-[#FAF7F2] p-12 md:p-16 text-center space-y-8 shadow-2xl">
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white max-w-2xl mx-auto leading-tight">
              Ready to acquire or consign your next piece?
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link
                href="/collections/all"
                className="luxury-btn-sky"
              >
                Explore Current Pieces
              </Link>
              <Link
                href="/pages/sell-with-us"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-[#C5EEF2]/40 text-[#FAF7F2] text-sm uppercase font-bold tracking-wider hover:bg-[#C5EEF2]/10 transition shadow-sm"
              >
                Consign With Us
              </Link>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

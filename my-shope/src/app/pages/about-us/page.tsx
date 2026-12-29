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
                  src="/abdelrahman.jpg"
                  alt="Abdelrahman Al-Hashimi"
                  className="size-full object-cover object-[50%_48%]"
                />
                <div className="absolute bottom-6 inset-x-6 p-6 rounded-[2rem] bg-white/95 backdrop-blur-md border border-[#E8DFD3] flex items-center justify-between shadow-xl">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-[#1A1513]">Abdelrahman Al-Hashimi</h3>
                    <p className="text-xs text-[#A39084] uppercase tracking-widest font-bold mt-0.5">Founder &amp; Head Sourcer</p>
                  </div>
                  <span className="text-xs font-bold px-4 py-1.5 rounded-full bg-[#C5EEF2] border border-[#9CDAE1] text-[#1A1513]">
                    Online Only
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#C5EEF2] border border-[#9CDAE1] text-xs font-bold tracking-[0.25em] text-[#1A1513] uppercase shadow-sm">
                <Sparkles className="size-4 text-[#1A1513]" />
                <span>The Story of ZV85 BOUTIQUE</span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-[#1A1513] leading-[1.15]">
                The Story of ZV85 BOUTIQUE
              </h1>
              <p className="text-base md:text-lg text-[#6E5D53] leading-relaxed">
                Driven by a genuine passion for luxury brands, horology, and the art of fine jewelry, Abdelrahman Al-Hashimi founded <strong>ZV85 BOUTIQUE</strong> with a vision that extends beyond the concept of buying and collecting, aiming to establish an uncompromising standard of authenticity in the Egyptian market.
              </p>
              <p className="text-base md:text-lg text-[#6E5D53] leading-relaxed">
                The idea was born from a deep appreciation for the craftsmanship, history, and details behind the creation of every timepiece and every piece of jewelry. Each piece carries a legacy of creativity in its design, reflecting years of expertise, precision, and attention to the finest details.
              </p>
              <p className="text-base md:text-lg text-[#6E5D53] leading-relaxed">
                With this philosophy in mind, Abdelrahman Al-Hashimi adopts a selective approach to choosing its pieces and sourcing channels, ensuring the authenticity of every item before presenting it to clients.
              </p>
              <p className="text-base md:text-lg text-[#6E5D53] leading-relaxed">
                Abdelrahman Al-Hashimi presents a curated selection of luxury timepieces, handbags, and jewelry, backed by a lifetime guarantee of authenticity and an unwavering commitment to ensuring that every acquisition is accompanied by the confidence and peace of mind it deserves.
              </p>
              <p className="text-sm font-bold tracking-wide text-[#2a201c] pt-1">
                One of the companies of The Husaynid Hashemite Family Group.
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

          {/* Official Arabic Story */}
          <div
            dir="rtl"
            className="p-8 md:p-12 rounded-[2.5rem] bg-[#efe9e0] border border-[#e2d8cb] space-y-5 shadow-sm text-right"
          >
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#1A1513]">
              قصة ZV85 BOUTIQUE
            </h2>
            <p className="text-base md:text-lg text-[#5c4738] leading-loose">
              بدافع شغفٍ حقيقي في العلامات الفاخرة والوقت وفنون صناعة المجوهرات، أسّس عبدالرحمن الهاشمي <strong>ZV85 Boutique</strong>، برؤية تتجاوز مفهوم البيع والاقتناء، وتهدف إلى ترسيخ معيار لا يقبل المساومة للأصالة في السوق المصري.
            </p>
            <p className="text-base md:text-lg text-[#5c4738] leading-loose">
              انبثقت الفكرة من تقدير عميق للحرفية والتاريخ والتفاصيل التي تقف خلف صناعة كل ساعة وكل قطعة مجوهرات. فكل قطعة تحمل في تصميمها إرثًا من الإبداع، وتعكس سنوات من الخبرة والدقة والاهتمام بأدق التفاصيل.
            </p>
            <p className="text-base md:text-lg text-[#5c4738] leading-loose">
              ومن هذا المنطلق، يتبنى عبدالرحمن الهاشمي نهجًا انتقائيًا في اختيار القطع ومصادرها، مع الحرص على التحقق من أصالة كل قطعة قبل تقديمها للعملاء.
            </p>
            <p className="text-base md:text-lg text-[#5c4738] leading-loose">
              يقدم عبدالرحمن الهاشمي مجموعة مختارة من الساعات الفاخرة والحقائب والمجوهرات، مع ضمان دائم على الأصالة، والتزام راسخ بأن تحظى كل عملية اقتناء بالثقة والاطمئنان اللذين تستحقهما.
            </p>
            <p className="text-sm font-bold text-[#2a201c] pt-2">
              إحدى شركات مجموعة الأسرة الحسينية الهاشمية.
            </p>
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
                  Transparent Representation
                </h3>
                <p className="text-sm text-[#6E5D53] leading-relaxed">
                  Every product is presented with clear and accurate descriptions. Images are sourced from official brand channels or our own photography, ensuring a reliable representation of the design and details of each piece.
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

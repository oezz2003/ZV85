import Link from "next/link";
import { ShieldCheck, Truck, MapPin, MessageCircle, Clock, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ShippingPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="flex-1 py-16 px-5 md:px-6">
        <div className="mx-auto max-w-4xl space-y-12">
          
          {/* Breadcrumb / Back */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#5c4738] hover:text-[#2a201c] transition font-semibold"
            >
              <ArrowLeft className="size-4" />
              <span>Back to Boutique</span>
            </Link>
          </div>

          {/* Header */}
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8c7361] font-bold">
              Boutique Logistics &amp; Security
            </span>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#2a201c] md:text-5xl">
              Shipping &amp; Delivery
            </h1>
            <p className="text-base text-[#5c4738] leading-relaxed">
              Because every piece we handle is authentic and of high value, we treat its handover with strict security and white-glove personal care.
            </p>
          </div>

          {/* Key Principle Banner */}
          <div className="p-6 rounded-2xl bg-[#efe9e0] border border-[#e2d8cb] flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm">
            <div className="size-12 rounded-xl bg-[#2a201c] text-[#f6f2ec] flex items-center justify-center shrink-0">
              <Clock className="size-6 text-[#c5eef2]" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#2a201c]">
                Preparation Upon Payment Clearance
              </h2>
              <p className="text-sm text-[#5c4738] mt-0.5">
                Each piece is meticulously inspected, prepared, and packaged after payment clears.
              </p>
            </div>
          </div>

          {/* Delivery Zones Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            
            {/* Zone 1: Direct Representative Hand-Delivery */}
            <div className="p-8 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-5 shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-4">
                <div className="size-12 rounded-2xl bg-[#efe9e0] border border-[#e2d8cb] flex items-center justify-center text-[#2a201c]">
                  <ShieldCheck className="size-6 text-emerald-800" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    Handled by Our Representatives
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#2a201c] mt-3">
                    New Cairo, El Shorouk, Obour &amp; 10th of Ramadan
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#5c4738]">
                  Deliveries are handled directly by our own trusted representatives, <strong>never by third-party shipping companies</strong>, to guarantee your valuable piece remains safe, insured, and verified until it is securely in your hands.
                </p>
              </div>

              <div className="pt-4 border-t border-[#e2d8cb] text-xs text-[#8c7361] flex items-center gap-2">
                <MapPin className="size-4 shrink-0" />
                <span>Dedicated private courier escort</span>
              </div>
            </div>

            {/* Zone 2: All Other Areas in Egypt */}
            <div className="p-8 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-5 shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-4">
                <div className="size-12 rounded-2xl bg-[#efe9e0] border border-[#e2d8cb] flex items-center justify-center text-[#2a201c]">
                  <Truck className="size-6 text-[#5c4738]" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5c4738] bg-[#efe9e0] px-2.5 py-1 rounded-full border border-[#e2d8cb]">
                    Custom Handover Protocol
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#2a201c] mt-3">
                    All Other Areas Across Egypt
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#5c4738]">
                  Delivery arrangements are agreed on individually for each piece. The available options are:
                </p>
                <ul className="text-sm space-y-2 text-[#5c4738] list-disc list-inside">
                  <li>
                    A secure handover at an agreed location within <strong>New Cairo</strong>.
                  </li>
                  <li>
                    Having a designated person collect the piece on your behalf, at your own responsibility.
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-[#e2d8cb] text-xs text-[#8c7361] flex items-center gap-2">
                <MapPin className="size-4 shrink-0" />
                <span>Individually coordinated per client</span>
              </div>
            </div>

          </div>

          {/* Coordination & WhatsApp CTA */}
          <div className="p-8 rounded-3xl bg-[#efe9e0] border border-[#e2d8cb] text-center space-y-5 shadow-sm">
            <h3 className="font-display text-2xl font-bold text-[#2a201c]">
              Delivery Timing &amp; Arrangements
            </h3>
            <p className="max-w-2xl mx-auto text-sm leading-relaxed text-[#5c4738]">
              Delivery timing and arrangements depend on the piece and destination. Please contact us on WhatsApp to confirm the details. We’ll notify you when your piece is ready for delivery and confirm the handover arrangements with you.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/?text=Hello%20ZV85%20Boutique,%20I%20would%20like%20to%20confirm%20delivery%20and%20handover%20arrangements."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#2a201c] text-[#f6f2ec] text-xs uppercase font-bold tracking-widest hover:bg-[#43342d] transition shadow-md"
              >
                <MessageCircle className="size-4 text-[#c5eef2]" />
                <span>Confirm Handover on WhatsApp</span>
              </a>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TermsOfServicePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="flex-1 py-16 px-5 md:px-6">
        <div className="mx-auto max-w-3xl space-y-10">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#5c4738] hover:text-[#2a201c] transition font-semibold"
            >
              <ArrowLeft className="size-4" />
              <span>Back to Boutique</span>
            </Link>
          </div>

          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8c7361] font-bold">
              Boutique Terms
            </span>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#2a201c] md:text-5xl">
              Terms of Service
            </h1>
          </div>

          <div className="text-sm leading-relaxed text-[#5c4738] space-y-6">
            <p>
              By accessing and acquiring pieces from <strong>ZV85 Boutique</strong>, you agree to our terms regarding luxury sourcing, appraisal submissions, and handover protocols.
            </p>
            <h2 className="font-display text-2xl font-bold text-[#2a201c]">Piece Availability &amp; Sourcing</h2>
            <p>
              Listed inventory represents unique, pre-owned or new-old-stock authenticated luxury pieces. Availability is subject to prior sale. Custom sourcing requests are handled on an individual concierge basis.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import Link from "next/link";
import { ArrowLeft, CheckCircle, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AuthenticityPolicyPage() {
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
              Provenance &amp; Guarantee
            </span>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#2a201c] md:text-5xl">
              100% Authenticity Guarantee
            </h1>
          </div>

          <div className="prose prose-stone text-sm leading-relaxed text-[#5c4738] space-y-6">
            <p>
              At <strong>ZV85 Boutique</strong>, authenticity is the non-negotiable core of everything we do. Every luxury timepiece, handbag, and jewel listed in our collection undergoes a rigorous, multi-point physical verification protocol before ever being offered for acquisition.
            </p>

            <div className="p-6 rounded-2xl bg-[#efe9e0] border border-[#e2d8cb] space-y-3">
              <h3 className="font-display text-lg font-bold text-[#2a201c] flex items-center gap-2">
                <ShieldCheck className="size-5 text-emerald-800" />
                <span>Our Provenance Standard</span>
              </h3>
              <p className="text-xs text-[#5c4738] leading-relaxed">
                We inspect reference numbers, serial engravings, movement calibers, materials, hallmarks, and historical documentation against manufacturer databases. We do not deal in replicas, aftermarket modifications, or ambiguous provenance.
              </p>
            </div>

            <h2 className="font-display text-2xl font-bold text-[#2a201c]">Inspection &amp; Verification</h2>
            <p>
              When a piece is acquired, clients are provided with full transparency. Any provenance documents, original boxes, warranty booklets, or appraisal certificates are clearly documented on the piece&apos;s listing and confirmed prior to handover.
            </p>

            <h2 className="font-display text-2xl font-bold text-[#2a201c]">Lifetime Authenticity Guarantee</h2>
            <p>
              Every piece acquired from ZV85 Boutique is backed by our lifetime authenticity guarantee. Should any piece ever be proven inauthentic, we guarantee a full refund of the purchase price, with no exceptions.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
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
              Data &amp; Discretion
            </span>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#2a201c] md:text-5xl">
              Privacy Policy
            </h1>
          </div>

          <div className="text-sm leading-relaxed text-[#5c4738] space-y-6">
            <p>
              At <strong>ZV85 Boutique</strong>, client confidentiality and transaction discretion are held to the highest standard. We collect only necessary details required to facilitate bespoke acquisitions, appraisal evaluations, and secure handovers.
            </p>
            <h2 className="font-display text-2xl font-bold text-[#2a201c]">Client Discretion</h2>
            <p>
              Your contact information, collector preferences, appraisal inquiries, and delivery arrangements are never sold or shared with external marketing entities. All records are maintained within our secure internal systems.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import Link from "next/link";
import { Mail, MapPin, MessageCircle, ExternalLink } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { WHATSAPP_URL } from "@/data/siteData";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="flex-1 py-16 px-5 md:px-6">
        <div className="mx-auto max-w-4xl space-y-12">
          
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.22em] text-[#8c7361] font-bold">
              Direct Concierge
            </span>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#2a201c] md:text-5xl">
              Contact ZV85 Boutique
            </h1>
            <p className="max-w-xl mx-auto text-base text-[#5c4738]">
              Have questions about a listed piece, sizing, provenance, or looking for bespoke sourcing in Cairo?
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="p-6 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-3 text-center shadow-sm">
              <div className="size-10 rounded-full bg-[#c5eef2] border border-[#9edae1] flex items-center justify-center mx-auto text-[#2a201c]">
                <ExternalLink className="size-5" />
              </div>
              <h3 className="font-bold text-base text-[#2a201c]">Instagram</h3>
              <p className="text-xs text-[#5c4738]">Instant messages &amp; video inspections</p>
              <a
                href="https://www.instagram.com/zv85.boutique"
                target="_blank"
                rel="noreferrer"
                className="inline-block text-xs font-bold text-[#2a201c] underline decoration-[#9edae1] decoration-2 underline-offset-4"
              >
                @zv85.boutique
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-3 text-center shadow-sm">
              <div className="size-10 rounded-full bg-[#c5eef2] border border-[#9edae1] flex items-center justify-center mx-auto text-[#2a201c]">
                <MessageCircle className="size-5" />
              </div>
              <h3 className="font-bold text-base text-[#2a201c]">WhatsApp Desk</h3>
              <p className="text-xs text-[#5c4738]">Direct voice &amp; chat with our sourcers</p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-xs font-bold text-[#2a201c] underline decoration-[#9edae1] decoration-2 underline-offset-4"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-3 text-center shadow-sm">
              <div className="size-10 rounded-full bg-[#c5eef2] border border-[#9edae1] flex items-center justify-center mx-auto text-[#2a201c]">
                <Mail className="size-5" />
              </div>
              <h3 className="font-bold text-base text-[#2a201c]">Email</h3>
              <p className="text-xs text-[#5c4738]">For sourcing requests &amp; inquiries</p>
              <a
                href="mailto:zv85.boutique@gmail.com"
                className="inline-block text-xs font-bold text-[#2a201c] underline decoration-[#9edae1] decoration-2 underline-offset-4 break-all"
              >
                zv85.boutique@gmail.com
              </a>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

"use client";

import { useState } from "react";
import { Check, ShieldCheck, Sparkles, Building2, Store, Users, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function JoinMarketplacePage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    storeName: "",
    phone: "",
    email: "",
    category: "Horology (Watches)",
    instagram: "",
    inventorySize: "1-5 pieces",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Submission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="flex-1 py-16 px-5 md:px-6">
        <div className="mx-auto max-w-4xl space-y-16">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c5eef2] border border-[#9edae1] text-xs font-semibold tracking-[0.2em] text-[#2a201c] uppercase">
              <Building2 className="size-3.5 text-[#2a201c]" />
              <span>Dealer &amp; Collector Network</span>
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#2a201c] md:text-6xl">
              Join the ZV85 Marketplace
            </h1>
            <p className="text-base text-[#5c4738] leading-relaxed">
              Expand your reach across Cairo and the Middle East. Partner with ZV85 Boutique to list your certified original watches, bags, and luxury inventory to our verified private client base.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#efe9e0] border border-[#e2d8cb] space-y-3">
              <div className="size-10 rounded-xl bg-[#c5eef2] border border-[#9edae1] flex items-center justify-center font-bold text-sm text-[#2a201c]">
                <Users className="size-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#2a201c]">High Net-Worth Collectors</h3>
              <p className="text-xs text-[#5c4738] leading-relaxed">
                Direct exposure to serious buyers seeking collector timepieces and authenticated luxury goods.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#efe9e0] border border-[#e2d8cb] space-y-3">
              <div className="size-10 rounded-xl bg-[#c5eef2] border border-[#9edae1] flex items-center justify-center font-bold text-sm text-[#2a201c]">
                <ShieldCheck className="size-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#2a201c]">Zero Counterfeits Policy</h3>
              <p className="text-xs text-[#5c4738] leading-relaxed">
                We protect your reputation. Only vetted, 100% original dealers are invited into our circle.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#efe9e0] border border-[#e2d8cb] space-y-3">
              <div className="size-10 rounded-xl bg-[#c5eef2] border border-[#9edae1] flex items-center justify-center font-bold text-sm text-[#2a201c]">
                <Store className="size-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#2a201c]">Nationwide Online Reach</h3>
              <p className="text-xs text-[#5c4738] leading-relaxed">
                Take advantage of our Cairo inspection, escrow verification, and insured armored dispatch.
              </p>
            </div>
          </div>

          {/* Partner Application Form */}
          <div className="max-w-2xl mx-auto">
            {submitted ? (
              <div className="p-10 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] text-center space-y-6 shadow-xl">
                <div className="size-16 rounded-full bg-[#c5eef2] border border-[#9edae1] text-[#2a201c] flex items-center justify-center mx-auto shadow-md">
                  <Check className="size-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-3xl font-bold text-[#2a201c]">
                    Application Submitted
                  </h3>
                  <p className="text-sm text-[#5c4738] max-w-md mx-auto leading-relaxed">
                    Thank you. Abdelrahman Al-Hashimi and our partnership team will review your dealer profile and contact you via WhatsApp within 48 hours.
                  </p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3 rounded-xl bg-[#2a201c] text-[#f6f2ec] text-xs uppercase font-bold hover:bg-[#43342d]"
                >
                  Submit Another Profile
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 md:p-12 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-6 shadow-xl">
                <div className="border-b border-[#e2d8cb] pb-4">
                  <h3 className="font-display text-2xl font-bold text-[#2a201c]">Partner Application</h3>
                  <p className="text-xs text-[#5c4738] mt-1">Join as an authorized collector, store owner, or dealer.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                      Applicant Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Youssef Nabil"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                      Store / Boutique Name (if any)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Vintage Horology Cairo"
                      value={formData.storeName}
                      onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                      className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                      WhatsApp Contact <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+20 1..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="dealer@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                      Primary Inventory Specialty
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                    >
                      <option>Horology (Watches)</option>
                      <option>Designer Bags &amp; Leather</option>
                      <option>Fine Jewelry &amp; Diamonds</option>
                      <option>Mixed Luxury Inventory</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                      Estimated Inventory Size
                    </label>
                    <select
                      value={formData.inventorySize}
                      onChange={(e) => setFormData({ ...formData, inventorySize: e.target.value })}
                      className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                    >
                      <option>1 - 5 pieces</option>
                      <option>5 - 20 pieces</option>
                      <option>20+ pieces (Established Merchant)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                    Instagram / Website Link
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. @your_boutique"
                    value={formData.instagram}
                    onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                    className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                    Additional Notes or Types of Pieces You Hold
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us briefly about the brands you carry and provenance..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full min-h-13 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2a201c] text-[#f6f2ec] text-sm uppercase tracking-wider font-bold hover:bg-[#43342d] transition shadow-lg cursor-pointer disabled:opacity-50"
                >
                  <span>{loading ? "Submitting Application..." : "Submit Partner Application"}</span>
                  <ArrowRight className="size-4 text-[#c5eef2]" />
                </button>
              </form>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

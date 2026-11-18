"use client";

import { useState, useRef } from "react";
import { Check, UploadCloud, ShieldCheck, ArrowRight, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function SellWithUsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    category: "Horology (Watches)",
    brand: "",
    model: "",
    inclusions: "Full Collector Set (Box & Papers)",
    desiredPrice: "",
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const newUrls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const data = new FormData();
        data.append("file", files[i]);
        const res = await fetch("/api/upload", { method: "POST", body: data });
        const resData = await res.json();
        if (resData.url) newUrls.push(resData.url);
      }
      setUploadedImages((prev) => [...prev, ...newUrls]);
    } catch (err) {
      console.error(err);
      alert("Error uploading images");
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/sell-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          images: uploadedImages,
        }),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Error submitting details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="flex-1 py-14 px-5 md:px-6">
        <div className="mx-auto max-w-5xl space-y-16">
          
          {/* Header Title */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs uppercase tracking-[0.22em] text-[#8c7361] font-bold">
              Private Consignment Desk
            </span>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#2a201c] md:text-6xl">
              Sell or Consign Your Piece
            </h1>
            <p className="text-base text-[#5c4738] leading-relaxed">
              We offer discreet, upfront acquisitions and premium consignment placement for original watches, bags, and jewels in Cairo and across the region.
            </p>
          </div>

          {/* Form Container */}
          <div className="max-w-3xl mx-auto">
            {submitted ? (
              <div className="p-10 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] text-center space-y-6 shadow-xl">
                <div className="size-16 rounded-full bg-[#c5eef2] border border-[#9edae1] text-[#2a201c] flex items-center justify-center mx-auto shadow-md">
                  <Check className="size-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-3xl font-bold text-[#2a201c]">
                    Appraisal Request Submitted
                  </h3>
                  <p className="text-sm text-[#5c4738] max-w-md mx-auto leading-relaxed">
                    Thank you. Abdelrahman Al-Hashimi has received your submission. We will inspect your reference and connect with you on WhatsApp shortly.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setUploadedImages([]);
                    setFormData({
                      fullName: "",
                      phone: "",
                      category: "Horology (Watches)",
                      brand: "",
                      model: "",
                      inclusions: "Full Collector Set (Box & Papers)",
                      desiredPrice: "",
                    });
                  }}
                  className="px-8 py-3 rounded-xl bg-[#2a201c] text-[#f6f2ec] text-xs uppercase font-bold hover:bg-[#43342d] transition shadow-md"
                >
                  Submit Another Piece
                </button>
              </div>
            ) : (
              <div className="rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] p-8 md:p-12 shadow-xl space-y-8">
                
                <div className="p-4 rounded-2xl bg-[#c5eef2]/40 border border-[#9edae1] flex items-start gap-3 text-xs text-[#2a201c]">
                  <ShieldCheck className="size-5 shrink-0 text-[#2a201c] mt-0.5" />
                  <div>
                    <span className="font-bold block">100% Original Pieces Only</span>
                    <span className="text-[#5c4738]">We verify movement, hallmarks, and serials. Submissions of replica or aftermarket parts will be politely declined.</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Karim El-Sayed"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] placeholder-[#8c7361] focus:outline-none focus:border-[#9edae1] focus:bg-white transition"
                      />
                    </div>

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
                        className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] placeholder-[#8c7361] focus:outline-none focus:border-[#9edae1] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  {/* Category & Brand */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                        Piece Category <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1] focus:bg-white transition cursor-pointer"
                      >
                        <option>Horology (Watches)</option>
                        <option>Designer Bags &amp; Leather</option>
                        <option>Fine Jewelry &amp; Diamonds</option>
                        <option>Collector Accessories</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                        Brand House / Maison <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Longines, Michael Kors, Rolex"
                        value={formData.brand}
                        onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                        className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] placeholder-[#8c7361] focus:outline-none focus:border-[#9edae1] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  {/* Model & Reference */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                      Model Name &amp; Reference Number
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Dolcevita Quartz 37mm or Whitney Quilted Shoulder Bag"
                      value={formData.model}
                      onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                      className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] placeholder-[#8c7361] focus:outline-none focus:border-[#9edae1] focus:bg-white transition"
                    />
                  </div>

                  {/* Condition & Asking Price */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                        Provenance &amp; Set Inclusions
                      </label>
                      <select
                        value={formData.inclusions}
                        onChange={(e) => setFormData({ ...formData, inclusions: e.target.value })}
                        className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1] focus:bg-white transition cursor-pointer"
                      >
                        <option>Full Collector Set (Box &amp; Papers)</option>
                        <option>Watch/Bag with Original Box Only</option>
                        <option>Piece Only (No box or papers)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                        Target Price / Payout (EGP)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 85,000"
                        value={formData.desiredPrice}
                        onChange={(e) => setFormData({ ...formData, desiredPrice: e.target.value })}
                        className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] placeholder-[#8c7361] focus:outline-none focus:border-[#9edae1] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  {/* Photo Uploader */}
                  <div className="space-y-3">
                    <label className="block text-xs uppercase tracking-wider font-bold text-[#5c4738]">
                      Photos of the Piece (Dial, Caseback, Serial, Inclusions)
                    </label>
                    
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-[#9edae1] hover:border-[#2a201c] rounded-2xl p-8 text-center bg-[#c5eef2]/15 hover:bg-[#c5eef2]/30 transition duration-300 cursor-pointer"
                    >
                      <UploadCloud className="size-10 mx-auto text-[#2a201c] mb-2" />
                      <p className="text-sm font-bold text-[#2a201c]">
                        {uploading ? "Uploading photos..." : "Click or drag photos here to upload"}
                      </p>
                      <p className="text-xs text-[#8c7361] mt-1">High-resolution JPEG, PNG, or WEBP</p>
                      <input
                        type="file"
                        ref={fileInputRef}
                        multiple
                        onChange={handleFileChange}
                        accept="image/*"
                        className="hidden"
                      />
                    </div>

                    {/* Image Previews */}
                    {uploadedImages.length > 0 && (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-2">
                        {uploadedImages.map((url, idx) => (
                          <div key={idx} className="relative rounded-xl overflow-hidden border border-[#e2d8cb] aspect-square bg-[#efe9e0] group">
                            <img src={url} alt="Uploaded piece" className="size-full object-cover" />
                            <button
                              type="button"
                              onClick={() => removeImage(idx)}
                              className="absolute top-1 right-1 size-6 rounded-full bg-[#2a201c] text-white flex items-center justify-center opacity-80 hover:opacity-100 transition"
                            >
                              <X className="size-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4 border-t border-[#e2d8cb]">
                    <button
                      type="submit"
                      disabled={loading || uploading}
                      className="w-full min-h-14 inline-flex items-center justify-center gap-3 rounded-xl bg-[#2a201c] text-[#f6f2ec] text-sm uppercase tracking-wider font-bold hover:bg-[#43342d] transition duration-300 shadow-lg cursor-pointer disabled:opacity-50"
                    >
                      <span>{loading ? "Transmitting Submission..." : "Submit for Private Valuation"}</span>
                      <ArrowRight className="size-4 text-[#c5eef2]" />
                    </button>
                  </div>

                </form>
              </div>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { X, Sparkles, Check, Watch, ShoppingBag, Gem } from "lucide-react";

export default function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if user has already seen or closed popup
    const seen = localStorage.getItem("zv85_welcome_seen");
    if (!seen) {
      // Trigger after 2 seconds
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    localStorage.setItem("zv85_welcome_seen", "true");
  };

  const toggleInterest = (item: string) => {
    if (interests.includes(item)) {
      setInterests(interests.filter((i) => i !== item));
    } else {
      setInterests([...interests, item]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, interests, source: "welcome_popup" }),
      });
      setSubmitted(true);
      localStorage.setItem("zv85_welcome_seen", "true");
      setTimeout(() => {
        setIsOpen(false);
      }, 2500);
    } catch (err) {
      console.error(err);
      alert("Error submitting details");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-300">
      <div className="bg-[#fdfbf7] border border-[#e2d8cb] rounded-3xl w-full max-w-md p-8 relative shadow-2xl space-y-6">
        
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="absolute top-5 right-5 text-[#8c7361] hover:text-[#2a201c] size-8 rounded-full flex items-center justify-center hover:bg-[#efe9e0] transition cursor-pointer"
          aria-label="Close modal"
        >
          <X className="size-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="size-14 rounded-full bg-[#c5eef2] border border-[#9edae1] text-[#2a201c] flex items-center justify-center mx-auto shadow-sm">
              <Check className="size-7" />
            </div>
            <h3 className="font-display text-2xl font-bold text-[#2a201c]">
              Welcome to the Vault
            </h3>
            <p className="text-sm text-[#5c4738]">
              Your preferences have been registered. You will receive private notifications when new verified acquisitions arrive in Cairo.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2 text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c5eef2] border border-[#9edae1] text-[10px] font-bold uppercase tracking-widest text-[#2a201c]">
                <Sparkles className="size-3" />
                <span>Cairo Boutique VIP Club</span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#2a201c]">
                Curated Just for You
              </h2>
              <p className="text-xs text-[#5c4738] max-w-xs mx-auto">
                Join our private collector list for immediate access to newly sourced pieces before public listing.
              </p>
            </div>

            {/* Interest selection pills */}
            <div className="space-y-2">
              <label className="block text-xs uppercase font-bold text-[#5c4738] text-center">
                What are you looking for? (Select all that apply)
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => toggleInterest("Watches")}
                  className={`p-3 rounded-2xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition cursor-pointer ${
                    interests.includes("Watches")
                      ? "border-[#2a201c] bg-[#2a201c] text-[#f6f2ec] shadow-sm"
                      : "border-[#e2d8cb] bg-[#efe9e0]/60 text-[#5c4738] hover:border-[#2a201c]"
                  }`}
                >
                  <Watch className="size-4" />
                  <span>Watches</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleInterest("Bags")}
                  className={`p-3 rounded-2xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition cursor-pointer ${
                    interests.includes("Bags")
                      ? "border-[#2a201c] bg-[#2a201c] text-[#f6f2ec] shadow-sm"
                      : "border-[#e2d8cb] bg-[#efe9e0]/60 text-[#5c4738] hover:border-[#2a201c]"
                  }`}
                >
                  <ShoppingBag className="size-4" />
                  <span>Bags</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleInterest("Jewelry")}
                  className={`p-3 rounded-2xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition cursor-pointer ${
                    interests.includes("Jewelry")
                      ? "border-[#2a201c] bg-[#2a201c] text-[#f6f2ec] shadow-sm"
                      : "border-[#e2d8cb] bg-[#efe9e0]/60 text-[#5c4738] hover:border-[#2a201c]"
                  }`}
                >
                  <Gem className="size-4" />
                  <span>Jewelry</span>
                </button>
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <label className="block text-xs uppercase font-bold text-[#5c4738]">
                Your Email Address
              </label>
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-3 text-sm text-[#2a201c] placeholder-[#8c7361] focus:outline-none focus:border-[#9edae1] focus:bg-white transition"
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-12 inline-flex items-center justify-center rounded-xl bg-[#2a201c] text-[#f6f2ec] text-xs uppercase tracking-wider font-bold hover:bg-[#43342d] transition shadow-md cursor-pointer disabled:opacity-50"
            >
              {loading ? "Joining..." : "Get VIP Access"}
            </button>
          </form>
        )}

      </div>
    </div>
  );
}

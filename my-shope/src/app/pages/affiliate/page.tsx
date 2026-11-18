"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Send, Sparkles, Share2, Users, Globe2, Award, HeartHandshake } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AffiliatePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    instagramUsername: "",
    tiktokUsername: "",
    otherSocialProfiles: "",
    totalFollowers: "",
    contentType: "",
    audienceLocation: "",
    previousExperience: "",
    promotionStrategy: "",
    reasonToJoin: "",
    audienceLuxuryInterest: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/affiliates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
      } else {
        setError(data.error || "Failed to submit application. Please try again.");
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="flex-1 py-14 px-5 md:px-6">
        <div className="mx-auto max-w-3xl space-y-10">
          
          {/* Back link */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#5c4738] hover:text-[#2a201c] transition font-semibold"
            >
              <ArrowLeft className="size-4" />
              <span>Back to Boutique</span>
            </Link>
          </div>

          {/* Heading */}
          <div className="text-center space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8c7361] font-bold">
              Partnership &amp; Creator Network
            </span>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#2a201c] md:text-5xl">
              Affiliate Application Form
            </h1>
            <p className="max-w-xl mx-auto text-base text-[#5c4738] leading-relaxed">
              Join the ZV85 BOUTIQUE affiliate &amp; creator circle. Partner with us to curate and introduce authentic luxury watches, bags, and high-value jewelry to your discerning audience.
            </p>
          </div>

          {/* Value Props */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-[#efe9e0] border border-[#e2d8cb] text-center space-y-2">
              <Award className="size-6 text-[#2a201c] mx-auto" />
              <h4 className="font-bold text-sm text-[#2a201c]">100% Original Pieces</h4>
              <p className="text-xs text-[#5c4738]">Promote verified horology &amp; iconic luxury</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#efe9e0] border border-[#e2d8cb] text-center space-y-2">
              <HeartHandshake className="size-6 text-[#2a201c] mx-auto" />
              <h4 className="font-bold text-sm text-[#2a201c]">High Payout Tiers</h4>
              <p className="text-xs text-[#5c4738]">Generous commissions per closed acquisition</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#efe9e0] border border-[#e2d8cb] text-center space-y-2">
              <Sparkles className="size-6 text-[#2a201c] mx-auto" />
              <h4 className="font-bold text-sm text-[#2a201c]">Bespoke Concierge</h4>
              <p className="text-xs text-[#5c4738]">Direct access to rare inventory sourcing</p>
            </div>
          </div>

          {submitted ? (
            /* Success confirmation */
            <div className="p-10 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] text-center space-y-6 shadow-sm">
              <div className="size-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center mx-auto">
                <CheckCircle2 className="size-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-3xl font-bold text-[#2a201c]">Application Received</h3>
                <p className="max-w-md mx-auto text-sm text-[#5c4738] leading-relaxed">
                  Thank you for applying to join the ZV85 BOUTIQUE affiliate circle. Our partnerships team will review your channels and get in touch with you via WhatsApp.
                </p>
              </div>
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href="/"
                  className="px-6 py-3 rounded-xl bg-[#2a201c] text-xs font-bold uppercase tracking-widest text-[#f6f2ec] hover:bg-[#43342d] transition"
                >
                  Return to Collection
                </Link>
                <a
                  href={`https://wa.me/?text=Hello%20ZV85%20Boutique,%20I%20just%20submitted%20my%20Affiliate%20Application%20under%20the%20name%20${encodeURIComponent(formData.fullName)}.`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-xl border border-[#e2d8cb] bg-[#efe9e0] text-xs font-bold uppercase tracking-widest text-[#2a201c] hover:bg-[#e2d8cb] transition"
                >
                  Follow up on WhatsApp
                </a>
              </div>
            </div>
          ) : (
            /* Form */
            <form onSubmit={handleSubmit} className="p-8 sm:p-10 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] shadow-sm space-y-8">
              
              {error && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold text-center">
                  {error}
                </div>
              )}

              {/* Section: Contact Details */}
              <div className="space-y-4 pb-6 border-b border-[#e2d8cb]">
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#8c7361]">
                  Contact &amp; Identification
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5c4738] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full bg-[#efe9e0]/70 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5c4738] mb-1.5">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. +20 100 123 4567"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-[#efe9e0]/70 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5c4738] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="yourname@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-[#efe9e0]/70 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
                  />
                </div>
              </div>

              {/* Section: Social Media & Reach */}
              <div className="space-y-4 pb-6 border-b border-[#e2d8cb]">
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#8c7361]">
                  Social Media &amp; Audience Reach
                </h3>

                {/* 1. Instagram Username */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5c4738] mb-1.5">
                    1. Instagram Username
                  </label>
                  <input
                    type="text"
                    name="instagramUsername"
                    placeholder="@yourusername"
                    value={formData.instagramUsername}
                    onChange={handleChange}
                    className="w-full bg-[#efe9e0]/70 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
                  />
                </div>

                {/* 2. TikTok Username */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5c4738] mb-1.5">
                    2. TikTok Username
                  </label>
                  <input
                    type="text"
                    name="tiktokUsername"
                    placeholder="@yourusername"
                    value={formData.tiktokUsername}
                    onChange={handleChange}
                    className="w-full bg-[#efe9e0]/70 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
                  />
                </div>

                {/* 3. Other Social Media Profiles or Website */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5c4738] mb-1.5">
                    3. Other Social Media Profiles or Website
                  </label>
                  <input
                    type="text"
                    name="otherSocialProfiles"
                    placeholder="Add your profile or website link"
                    value={formData.otherSocialProfiles}
                    onChange={handleChange}
                    className="w-full bg-[#efe9e0]/70 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
                  />
                </div>

                {/* 4. Total Number of Followers */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5c4738] mb-1.5">
                    4. Total Number of Followers
                  </label>
                  <input
                    type="text"
                    name="totalFollowers"
                    placeholder="Enter your approximate total follower count"
                    value={formData.totalFollowers}
                    onChange={handleChange}
                    className="w-full bg-[#efe9e0]/70 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
                  />
                </div>
              </div>

              {/* Section: Content & Audience Demographics */}
              <div className="space-y-5 pb-6 border-b border-[#e2d8cb]">
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#8c7361]">
                  Content &amp; Demographics
                </h3>

                {/* 5. What type of content do you create? */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5c4738] mb-1.5">
                    5. What type of content do you create?
                  </label>
                  <input
                    type="text"
                    name="contentType"
                    placeholder="For example: watches, luxury, fashion, bags, jewelry, or lifestyle"
                    value={formData.contentType}
                    onChange={handleChange}
                    className="w-full bg-[#efe9e0]/70 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
                  />
                </div>

                {/* 6. Where is most of your audience located? */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5c4738] mb-1.5">
                    6. Where is most of your audience located?
                  </label>
                  <input
                    type="text"
                    name="audienceLocation"
                    placeholder="For example: Egypt, Saudi Arabia, the GCC, Europe, or the USA"
                    value={formData.audienceLocation}
                    onChange={handleChange}
                    className="w-full bg-[#efe9e0]/70 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
                  />
                </div>

                {/* 10. Does your audience have an interest in luxury watches, bags, jewelry, or other high-value products? */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5c4738] mb-1.5">
                    10. Does your audience have an interest in luxury watches, bags, jewelry, or other high-value products?
                  </label>
                  <textarea
                    rows={2}
                    name="audienceLuxuryInterest"
                    placeholder="Tell us about your audience and their interests"
                    value={formData.audienceLuxuryInterest}
                    onChange={handleChange}
                    className="w-full bg-[#efe9e0]/70 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
                  />
                </div>
              </div>

              {/* Section: Experience & Promotion Strategy */}
              <div className="space-y-5">
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#8c7361]">
                  Experience &amp; Vision
                </h3>

                {/* 7. Have you worked with affiliate programs before? If yes, which ones? */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5c4738] mb-1.5">
                    7. Have you worked with affiliate programs before? If yes, which ones?
                  </label>
                  <textarea
                    rows={2}
                    name="previousExperience"
                    placeholder="Tell us about your previous affiliate experience"
                    value={formData.previousExperience}
                    onChange={handleChange}
                    className="w-full bg-[#efe9e0]/70 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
                  />
                </div>

                {/* 8. How would you promote ZV85 BOUTIQUE? */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5c4738] mb-1.5">
                    8. How would you promote ZV85 BOUTIQUE?
                  </label>
                  <textarea
                    rows={3}
                    name="promotionStrategy"
                    placeholder="Tell us how you would introduce ZV85 BOUTIQUE to your audience"
                    value={formData.promotionStrategy}
                    onChange={handleChange}
                    className="w-full bg-[#efe9e0]/70 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
                  />
                </div>

                {/* 9. Why would you like to become a ZV85 BOUTIQUE affiliate? */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5c4738] mb-1.5">
                    9. Why would you like to become a ZV85 BOUTIQUE affiliate?
                  </label>
                  <textarea
                    rows={3}
                    name="reasonToJoin"
                    placeholder="Tell us why you would like to join our affiliate program"
                    value={formData.reasonToJoin}
                    onChange={handleChange}
                    className="w-full bg-[#efe9e0]/70 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 border-t border-[#e2d8cb]">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-[#2a201c] text-[#f6f2ec] text-xs uppercase font-bold tracking-widest hover:bg-[#43342d] transition shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span>Submitting Application...</span>
                  ) : (
                    <>
                      <Send className="size-4 text-[#c5eef2]" />
                      <span>Submit Affiliate Application</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}

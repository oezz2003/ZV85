import { Suspense } from "react";
import { connection } from "next/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CollectionView from "@/components/CollectionView";
import { getProducts } from "@/lib/productsStore";
import { WHATSAPP_URL } from "@/data/siteData";

async function JewelryContent() {
  await connection();
  const products = await getProducts();
  const jewelry = products.filter((p) => p.category === "JEWELRY");

  return (
    <CollectionView
      products={jewelry}
      badge="Fine Jewelry"
      title="Curated Jewelry"
      subtitle="Original fine jewelry pieces curated online. Filter by brand or request bespoke sourcing."
      showCategoryFilter={false}
    />
  );
}

export default function JewelryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="flex-1 py-12 px-5 md:px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <Suspense fallback={<div className="py-20 text-center text-sm text-[#5c4738]">Loading jewelry...</div>}>
            <JewelryContent />
          </Suspense>

          <div className="p-8 rounded-3xl bg-[#efe9e0] border border-[#e2d8cb] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#2a201c]">
                Looking for a specific jewelry piece?
              </h3>
              <p className="mt-2 text-sm text-[#5c4738] max-w-md">
                Send us a photo or reference and we will source it directly through our private network.
              </p>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center rounded-xl bg-[#2a201c] px-7 text-sm font-semibold text-[#f6f2ec] uppercase hover:bg-[#43342d] transition shadow-md"
            >
              Request Sourcing
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

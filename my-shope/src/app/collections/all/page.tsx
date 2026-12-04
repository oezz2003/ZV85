import { Suspense } from "react";
import { connection } from "next/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CollectionView from "@/components/CollectionView";
import { getProducts } from "@/lib/productsStore";

async function AllCollectionContent() {
  await connection();
  const products = await getProducts();

  return (
    <CollectionView
      products={products}
      badge="Full Vault"
      title="All Available Pieces"
      subtitle="Browse our complete vault of certified original timepieces and rare designer leather goods. Filter by brand or search reference."
    />
  );
}

export default function AllCollectionPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="flex-1 py-12 px-5 md:px-6">
        <div className="mx-auto max-w-6xl">
          <Suspense fallback={<div className="py-20 text-center text-sm text-[#5c4738]">Loading collection...</div>}>
            <AllCollectionContent />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CollectionView from "@/components/CollectionView";
import { PRODUCTS } from "@/data/siteData";

export default function AllCollectionPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="flex-1 py-12 px-5 md:px-6">
        <div className="mx-auto max-w-6xl">
          <CollectionView
            products={PRODUCTS}
            badge="Full Vault"
            title="All Available Pieces"
            subtitle="Browse our complete vault of certified original timepieces and rare designer leather goods. Filter by brand or search reference."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

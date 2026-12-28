import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CollectionView from "@/components/CollectionView";
import { getBrands } from "@/lib/brandsStore";
import { getProducts } from "@/lib/productsStore";

function brandToSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

interface BrandPageProps {
  params: Promise<{ slug: string }>;
}

async function BrandDetailContent({ params }: BrandPageProps) {
  await connection();
  const { slug } = await params;
  const [brands, products] = await Promise.all([getBrands(), getProducts()]);

  const brand = brands.find((b) => brandToSlug(b.name) === slug.toLowerCase());
  const matchedProducts = products.filter(
    (p) =>
      brandToSlug(p.brand) === slug.toLowerCase() ||
      (brand && p.brand.toLowerCase() === brand.name.toLowerCase())
  );

  if (!brand && matchedProducts.length === 0) {
    notFound();
  }

  const brandName = brand ? brand.name : matchedProducts[0].brand;

  return (
    <CollectionView
      products={matchedProducts}
      badge="Brand Vault"
      title={brandName}
      subtitle={`Browse all curated original ${brandName} pieces. Filter by watches, bags, jewelry, or accessories.`}
      initialBrand={brandName}
      brandInfo={brand}
      showBrandFilter={false}
      showCategoryFilter={true}
    />
  );
}

export default function BrandDetailPage({ params }: BrandPageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="flex-1 py-12 px-5 md:px-6">
        <div className="mx-auto max-w-6xl">
          <Suspense fallback={<div className="py-20 text-center text-sm text-[#5c4738]">Loading brand...</div>}>
            <BrandDetailContent params={params} />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}

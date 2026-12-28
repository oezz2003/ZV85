import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getBrands } from "@/lib/brandsStore";
import { getProducts } from "@/lib/productsStore";

function brandToSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

async function BrandsGridContent() {
  await connection();
  const [brands, products] = await Promise.all([getBrands(), getProducts()]);

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {brands.map((brand) => {
        const count = products.filter(
          (p) => p.brand.toLowerCase() === brand.name.toLowerCase()
        ).length;
        const slug = brandToSlug(brand.name);

        return (
          <Link
            key={brand.name}
            href={`/brands/${slug}`}
            className="group block rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] p-6 shadow-sm hover:border-[#2a201c] transition text-center space-y-4"
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#efe9e0] p-4 flex items-center justify-center">
              <img
                src={brand.image}
                alt={brand.name}
                className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
              />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-[#2a201c]">
                {brand.name}
              </h2>
              <p className="mt-1 text-xs text-[#8c7361]">
                {count} {count === 1 ? "piece" : "pieces"} available
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default function BrandsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="flex-1 py-12 px-5 md:px-6">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="border-b border-[#e2d8cb] pb-8">
            <span className="text-xs uppercase tracking-[0.22em] text-[#8c7361] font-bold">
              Curated Maisons
            </span>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#2a201c] md:text-5xl">
              Shop by Brand
            </h1>
            <p className="mt-4 max-w-xl text-base text-[#5c4738]">
              Explore every maison in our online vault. Select a brand to browse its pieces and filter by category.
            </p>
          </div>

          <Suspense fallback={<div className="py-20 text-center text-sm text-[#5c4738]">Loading brands...</div>}>
            <BrandsGridContent />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}

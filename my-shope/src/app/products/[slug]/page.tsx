import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ProductDetailClient from "@/components/ProductDetailClient";
import { PRODUCTS, WHATSAPP_URL } from "@/data/siteData";
import { getProducts } from "@/lib/productsStore";

export async function generateStaticParams() {
  return PRODUCTS.map((product) => {
    const slug = product.href.replace("/products/", "");
    return { slug };
  });
}

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function ProductContent({ params }: PageProps) {
  await connection();
  const { slug } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.href.includes(slug) || p.id === slug);

  if (!product) {
    notFound();
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl">
      {/* Back button */}
      <Link
        href="/collections/all"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#5c4738] hover:text-[#2a201c] transition mb-8 font-semibold"
      >
        <ArrowLeft className="size-4" />
        <span>Back to Collection</span>
      </Link>

      {/* Interactive Product Gallery, Variants & Order CTA */}
      <ProductDetailClient product={product} />

      {/* Related Pieces */}
      {related.length > 0 && (
        <div className="mt-20 pt-12 border-t border-[#e2d8cb] space-y-8">
          <h2 className="font-display text-3xl font-bold text-[#2a201c]">
            You May Also Like
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      )}

      {/* Sourcing Banner */}
      <div className="mt-16 p-8 rounded-3xl bg-[#efe9e0] border border-[#e2d8cb] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#2a201c]">
            {product.category === "WATCHES"
              ? "Looking for a specific watch reference?"
              : product.category === "BAGS"
              ? "Seeking a particular designer model?"
              : product.category === "JEWELRY"
              ? "Looking for a specific jewelry piece?"
              : "Looking for a specific piece?"}
          </h3>
          <p className="mt-2 text-sm text-[#5c4738] max-w-md">
            We locate unlisted references, discontinued models, and collector full-sets across our global network.
          </p>
        </div>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 items-center rounded-xl bg-[#2a201c] px-7 text-sm font-semibold text-[#f6f2ec] uppercase hover:bg-[#43342d] transition shadow-md shrink-0"
        >
          Request Sourcing
        </a>
      </div>
    </div>
  );
}

export default function ProductDetailPage({ params }: PageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="flex-1 py-12 px-5 md:px-6">
        <Suspense
          fallback={
            <div className="py-24 text-center text-sm text-[#5c4738]">
              Loading piece...
            </div>
          }
        >
          <ProductContent params={params} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

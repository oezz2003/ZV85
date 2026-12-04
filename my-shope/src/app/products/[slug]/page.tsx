import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MessageCircle, Lock, Truck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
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

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
  const isDirectPrice = product.price.startsWith("EGP");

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

      {/* Product main section */}
      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        
        {/* Gallery / Images */}
        <div className="space-y-4">
          <div className="luxury-card rounded-3xl p-8 bg-[#efe9e0] border border-[#e2d8cb] aspect-square flex items-center justify-center relative overflow-hidden shadow-lg">
            <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-[#c5eef2] border border-[#9edae1] text-xs font-semibold text-[#2a201c]">
              100% Certified Original
            </div>
            
            <img
              src={product.image}
              alt={product.name}
              className="max-h-full max-w-full object-contain filter drop-shadow-[0_16px_28px_rgba(92,71,56,0.2)]"
            />
          </div>

          {/* Delivery info badge */}
          <div className="p-4 rounded-xl bg-[#fdfbf7] border border-[#e2d8cb] flex items-center justify-between gap-3 text-xs text-[#5c4738]">
            <div className="flex items-center gap-3">
              <Truck className="size-4 text-[#2a201c] shrink-0" />
              <span>Representative hand-delivery in Cairo &amp; Shorouk. Secured handover across Egypt.</span>
            </div>
            <Link
              href="/policies/shipping-policy"
              className="text-[11px] font-bold text-[#2a201c] underline underline-offset-2 shrink-0 hover:text-[#5c4738]"
            >
              Shipping Policy
            </Link>
          </div>
        </div>

        {/* Product Meta & Actions */}
        <div className="space-y-8">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#8c7361] font-bold">
              {product.brand} • {product.category}
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#2a201c] md:text-5xl">
              {product.name}
            </h1>
            
            <div className="mt-6 flex items-baseline gap-4">
              <span className="text-xs uppercase tracking-wider text-[#8c7361] font-medium">Price:</span>
              <span className="font-display text-4xl font-bold text-[#2a201c]">
                {product.price}
              </span>
            </div>

            {/* Product Description */}
            {product.description && (
              <div className="mt-6 pt-6 border-t border-[#e2d8cb]">
                <h3 className="text-xs uppercase tracking-wider text-[#8c7361] font-bold mb-2">
                  About This Piece
                </h3>
                <p className="text-sm leading-relaxed text-[#5c4738] whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-4 pt-4 border-t border-[#e2d8cb]">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-[#2a201c] px-8 text-sm font-bold tracking-wider text-[#f6f2ec] uppercase transition hover:bg-[#43342d] shadow-md"
            >
              <MessageCircle className="size-4 text-[#c5eef2]" />
              <span>Inquire &amp; Order via WhatsApp</span>
            </a>

            <a
              href={`https://www.instagram.com/zv85.boutique`}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex min-h-13 items-center justify-center gap-3 rounded-xl border border-[#9edae1] bg-[#c5eef2]/50 px-8 text-sm font-semibold tracking-wider text-[#2a201c] uppercase hover:bg-[#c5eef2] transition"
            >
              <span>Chat on Instagram @zv85.boutique</span>
            </a>
          </div>

          {/* Specifications Box */}
          <div className="p-6 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-4 shadow-sm">
            <h3 className="text-sm uppercase tracking-wider font-bold text-[#2a201c]">Piece Specifications</h3>
            <dl className="divide-y divide-[#e2d8cb] text-sm">
              <div className="py-2.5 flex justify-between">
                <dt className="text-[#8c7361]">Condition</dt>
                <dd className="text-[#2a201c] font-medium">Original Verified</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-[#8c7361]">Authenticity</dt>
                <dd className="text-[#2a201c] font-bold">100% Original</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-[#8c7361]">Brand</dt>
                <dd className="text-[#2a201c] font-medium">{product.brand}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-[#8c7361]">Ships From</dt>
                <dd className="text-[#2a201c] font-medium">Cairo, Egypt</dd>
              </div>
            </dl>
          </div>

        </div>
      </div>

      {/* Related Pieces */}
      {related.length > 0 && (
        <div className="mt-20 pt-16 border-t border-[#e2d8cb]">
          <h2 className="font-display text-3xl font-bold text-[#2a201c] mb-8">
            Similar Pieces
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

export default function ProductDetailPage({ params }: PageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="flex-1 py-12 px-5 md:px-6">
        <Suspense fallback={<div className="text-center py-24 text-sm text-[#8c7361]">Loading piece details...</div>}>
          <ProductContent params={params} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

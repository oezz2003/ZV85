"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { MessageCircle, Truck } from "lucide-react";
import ProductGallery from "@/components/ProductGallery";
import { Product, ProductVariant, WHATSAPP_URL } from "@/data/siteData";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const variants = product.variants || [];
  const colorVariants = variants.filter((v) => v.type === "COLOR");
  const sizeVariants = variants.filter((v) => v.type === "SIZE");

  const [selectedColor, setSelectedColor] = useState<ProductVariant | null>(
    colorVariants[0] || null
  );
  const [selectedSize, setSelectedSize] = useState<ProductVariant | null>(
    sizeVariants[0] || null
  );

  const baseImages = useMemo(() => {
    if (product.images && product.images.length > 0) return product.images;
    return product.image ? [product.image] : [];
  }, [product.image, product.images]);

  // If the selected color variant has its own images, show them first
  const activeImages = useMemo(() => {
    if (selectedColor?.images && selectedColor.images.length > 0) {
      return selectedColor.images;
    }
    if (selectedSize?.images && selectedSize.images.length > 0) {
      return selectedSize.images;
    }
    return baseImages;
  }, [selectedColor, selectedSize, baseImages]);

  // Price priority: selected size price -> selected color price -> base product price
  const displayPrice =
    selectedSize?.price || selectedColor?.price || product.price;

  const computedDiscount = (() => {
    if (product.discountPercent && product.discountPercent > 0) {
      return product.discountPercent;
    }
    if (!product.retailPrice) return undefined;
    const retailNum = Number(product.retailPrice.replace(/[^0-9.]/g, ""));
    const currentNum = Number(displayPrice.replace(/[^0-9.]/g, ""));
    if (retailNum > 0 && currentNum > 0 && retailNum > currentNum) {
      return Math.round(((retailNum - currentNum) / retailNum) * 100);
    }
    return undefined;
  })();

  const showRetailComparison = Boolean(
    product.retailPrice &&
      product.retailPrice !== "Price on Request" &&
      displayPrice !== "Price on Request"
  );

  const isAlreadyPreOwned =
    Boolean(product.isPreOwned) ||
    /pre[\s-]?owned/i.test(`${product.name} ${product.description || ""}`);

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
      {/* Gallery / Images */}
      <div className="space-y-4">
        <ProductGallery
          key={activeImages.join("|")}
          images={activeImages}
          name={product.name}
        />

        {/* Delivery info badge */}
        <div className="p-4 rounded-xl bg-[#fdfbf7] border border-[#e2d8cb] flex items-center justify-between gap-3 text-xs text-[#5c4738]">
          <div className="flex items-center gap-3">
            <Truck className="size-4 text-[#2a201c] shrink-0" />
            <span>
              Representative hand-delivery in Cairo &amp; Shorouk. Secured handover across Egypt.
            </span>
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
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs uppercase tracking-[0.22em] text-[#8c7361] font-bold">
              {product.brand} • {product.category}
            </span>
            {isAlreadyPreOwned && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#efe9e0] border border-[#d7ccc0] text-[10px] font-bold uppercase tracking-wider text-[#2a201c]">
                Pre-Owned
              </span>
            )}
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#2a201c] md:text-5xl">
            {product.name}
          </h1>

          {showRetailComparison ? (
            <div className="mt-6 space-y-3">
              <div>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#8c7361] font-bold">
                  Retail Price
                </span>
                <span className="mt-0.5 block text-lg text-[#8c7361] line-through tabular-nums">
                  {product.retailPrice}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-[#8c7361] font-bold">
                    Our Price
                  </span>
                  <span className="mt-0.5 block font-display text-4xl font-bold text-[#9e2a2b] tabular-nums">
                    {displayPrice}
                  </span>
                </div>
                {computedDiscount && computedDiscount > 0 && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#e63946] text-white text-xs font-bold uppercase tracking-wide shadow-sm self-end mb-1.5">
                    {computedDiscount}% OFF
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-6 flex items-baseline gap-4">
              <span className="text-xs uppercase tracking-wider text-[#8c7361] font-medium">
                Price:
              </span>
              <span className="font-display text-4xl font-bold text-[#2a201c]">
                {displayPrice}
              </span>
            </div>
          )}

          {/* Color Variants */}
          {colorVariants.length > 0 && (
            <div className="mt-6 pt-6 border-t border-[#e2d8cb] space-y-3">
              <div className="flex items-center justify-between text-xs uppercase tracking-wider">
                <span className="text-[#8c7361] font-bold">Color</span>
                <span className="text-[#2a201c] font-semibold">
                  {selectedColor?.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {colorVariants.map((variant) => {
                  const isActive = selectedColor?.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedColor(variant)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                        isActive
                          ? "border-[#2a201c] bg-[#2a201c] text-[#f6f2ec] shadow-sm"
                          : "border-[#e2d8cb] bg-[#fdfbf7] text-[#2a201c] hover:border-[#8c7361]"
                      }`}
                    >
                      {variant.colorHex && (
                        <span
                          className="size-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: variant.colorHex }}
                        />
                      )}
                      <span>{variant.label}</span>
                      {variant.price && (
                        <span className={`text-[10px] ${isActive ? "text-[#c5eef2]" : "text-[#8c7361]"}`}>
                          {variant.price}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Variants */}
          {sizeVariants.length > 0 && (
            <div className="mt-6 pt-6 border-t border-[#e2d8cb] space-y-3">
              <div className="flex items-center justify-between text-xs uppercase tracking-wider">
                <span className="text-[#8c7361] font-bold">Size</span>
                <span className="text-[#2a201c] font-semibold">
                  {selectedSize?.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {sizeVariants.map((variant) => {
                  const isActive = selectedSize?.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedSize(variant)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                        isActive
                          ? "border-[#2a201c] bg-[#2a201c] text-[#f6f2ec] shadow-sm"
                          : "border-[#e2d8cb] bg-[#fdfbf7] text-[#2a201c] hover:border-[#8c7361]"
                      }`}
                    >
                      <span>{variant.label}</span>
                      {variant.price && (
                        <span className={`text-[10px] ${isActive ? "text-[#c5eef2]" : "text-[#8c7361]"}`}>
                          {variant.price}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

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
        <div className="space-y-3 pt-4 border-t border-[#e2d8cb]">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-[#2a201c] px-8 text-sm font-bold tracking-wider text-[#f6f2ec] uppercase transition hover:bg-[#43342d] shadow-md"
          >
            <MessageCircle className="size-4 text-[#c5eef2]" />
            <span>Inquire &amp; Order via WhatsApp</span>
          </a>

          {!isAlreadyPreOwned && (
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="w-full flex flex-col items-center justify-center rounded-xl border border-[#9edae1] bg-[#c5eef2]/45 px-6 py-3.5 text-center transition hover:bg-[#c5eef2]/80 no-underline"
            >
              <span className="text-xs font-bold tracking-wider text-[#2a201c] uppercase">
                Looking for a better price?
              </span>
              <span className="mt-0.5 text-xs text-[#5c4738]">
                Ask us about the pre-owned option.
              </span>
            </a>
          )}
        </div>

        {/* Specifications Box (Dynamic from dashboard, with fallback defaults) */}
        <div className="p-6 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-4 shadow-sm">
          <h3 className="text-sm uppercase tracking-wider font-bold text-[#2a201c]">
            Piece Specifications
          </h3>
          <dl className="divide-y divide-[#e2d8cb] text-sm">
            {product.specs && product.specs.length > 0 ? (
              product.specs.map((spec, idx) => (
                <div key={`${spec.label}-${idx}`} className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#8c7361]">{spec.label}</dt>
                  <dd className="text-[#2a201c] font-medium text-right">{spec.value}</dd>
                </div>
              ))
            ) : (
              <>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#8c7361]">Condition</dt>
                  <dd className="text-[#2a201c] font-medium">
                    {isAlreadyPreOwned ? "Pre-Owned (Verified)" : "Original Verified"}
                  </dd>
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
                  <dd className="text-[#2a201c] font-medium">Worldwide</dd>
                </div>
              </>
            )}
          </dl>
        </div>
      </div>
    </div>
  );
}

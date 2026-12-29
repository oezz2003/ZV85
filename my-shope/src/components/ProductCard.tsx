import Link from "next/link";
import { Product } from "@/data/siteData";

interface ProductCardProps {
  product: Product;
  aspect?: "square" | "portrait" | "video";
}

export default function ProductCard({ product, aspect = "square" }: ProductCardProps) {
  const aspectClass =
    aspect === "square"
      ? "aspect-square"
      : aspect === "portrait"
      ? "aspect-4/5"
      : "aspect-[4/3]";

  const hasRetail = Boolean(
    product.retailPrice &&
      product.retailPrice !== "Price on Request" &&
      product.price !== "Price on Request"
  );
  const discountPct = (() => {
    if (product.discountPercent && product.discountPercent > 0) {
      return product.discountPercent;
    }
    if (!hasRetail || !product.retailPrice) return undefined;
    const retailNum = Number(product.retailPrice.replace(/[^0-9.]/g, ""));
    const currentNum = Number(product.price.replace(/[^0-9.]/g, ""));
    if (retailNum > 0 && currentNum > 0 && retailNum > currentNum) {
      return Math.round(((retailNum - currentNum) / retailNum) * 100);
    }
    return undefined;
  })();

  return (
    <Link
      className="product-card group block text-ink no-underline"
      href={product.href}
    >
      <div className={`product-card-media relative ${aspectClass} overflow-hidden rounded-card bg-card border border-line/50 p-4 flex items-center justify-center`}>
        {discountPct && discountPct > 0 && (
          <span className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full bg-[#e63946] text-white text-[10px] font-bold uppercase tracking-wide shadow-sm">
            {discountPct}% OFF
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="max-h-full max-w-full object-contain transition duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="pt-4">
        <p className="text-xs tracking-[0.18em] text-muted uppercase font-semibold">
          {product.category.toLowerCase()}
        </p>
        <p className="mt-1 font-display text-xl leading-snug line-clamp-2 text-ink">
          {product.name}
        </p>
        {hasRetail ? (
          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold text-[#9e2a2b]">{product.price}</span>
            <span className="text-xs text-[#8c7361] line-through">{product.retailPrice}</span>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted font-medium">
            {product.price}
          </p>
        )}
      </div>
    </Link>
  );
}

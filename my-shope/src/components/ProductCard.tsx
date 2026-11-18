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

  return (
    <Link
      className="product-card group block text-ink no-underline"
      href={product.href}
    >
      <div className={`product-card-media relative ${aspectClass} overflow-hidden rounded-card bg-card border border-line/50 p-4 flex items-center justify-center`}>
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
        <p className="mt-1 text-sm text-muted font-medium">
          {product.price}
        </p>
      </div>
    </Link>
  );
}

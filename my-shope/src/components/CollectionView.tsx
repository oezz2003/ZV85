"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, X, ArrowUpDown } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/data/siteData";

interface CollectionViewProps {
  products: Product[];
  title: string;
  subtitle: string;
  badge: string;
}

export default function CollectionView({
  products,
  title,
  subtitle,
  badge,
}: CollectionViewProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">("default");

  // Extract unique brands
  const availableBrands = Array.from(
    new Set(products.map((p) => p.brand).filter(Boolean))
  );

  // Filter & Sort products
  const filtered = products
    .filter((p) => {
      const matchesBrand =
        selectedBrand === "ALL" || p.brand.toLowerCase() === selectedBrand.toLowerCase();
      const matchesSearch =
        searchQuery === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesBrand && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "default") return 0;
      const priceA = parseInt(a.price.replace(/[^0-9]/g, "")) || 0;
      const priceB = parseInt(b.price.replace(/[^0-9]/g, "")) || 0;
      return sortBy === "price-asc" ? priceA - priceB : priceB - priceA;
    });

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div className="border-b border-[#e2d8cb] pb-8">
        <span className="text-xs uppercase tracking-[0.22em] text-[#8c7361] font-bold">
          {badge}
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#2a201c] md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-base text-[#5c4738]">
          {subtitle}
        </p>
      </div>

      {/* Control Bar (Shadcn UI style clean bar) */}
      <div className="bg-[#fdfbf7] border border-[#e2d8cb] rounded-2xl p-4 shadow-sm space-y-4">
        
        {/* Top Controls: Search + Sort + Clear */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          
          {/* Search Input with Icon */}
          <div className="relative flex-1 max-w-md">
            <Search className="size-4 text-[#8c7361] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search reference, model, dial..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#efe9e0]/60 border border-[#e2d8cb] rounded-xl pl-10 pr-9 py-2 text-sm text-[#2a201c] placeholder-[#8c7361] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8c7361] hover:text-[#2a201c]"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* Sort Selector & Stats */}
          <div className="flex items-center gap-3 justify-between sm:justify-end">
            <span className="text-xs text-[#8c7361] font-medium hidden md:inline">
              {filtered.length} piece{filtered.length === 1 ? "" : "s"} found
            </span>

            <div className="relative inline-flex items-center">
              <ArrowUpDown className="size-3.5 text-[#8c7361] absolute left-3 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#efe9e0]/60 border border-[#e2d8cb] rounded-xl pl-8 pr-8 py-2 text-xs font-semibold text-[#2a201c] focus:outline-none focus:border-[#2a201c] cursor-pointer appearance-none"
              >
                <option value="default">Sort by: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Brand Segmented Pills (Clean Horizontal Scroll) */}
        <div className="pt-3 border-t border-[#e2d8cb]/80 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <span className="text-xs uppercase font-bold text-[#8c7361] shrink-0 mr-1 flex items-center gap-1.5">
            <SlidersHorizontal className="size-3.5" />
            <span>Maison:</span>
          </span>

          <button
            onClick={() => setSelectedBrand("ALL")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide shrink-0 transition cursor-pointer flex items-center gap-1.5 ${
              selectedBrand === "ALL"
                ? "bg-[#2a201c] text-[#f6f2ec] shadow-sm"
                : "bg-[#efe9e0]/80 text-[#5c4738] hover:bg-[#efe9e0] hover:text-[#2a201c]"
            }`}
          >
            <span>All Pieces</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${selectedBrand === "ALL" ? "bg-white/20 text-white" : "bg-black/5 text-[#8c7361]"}`}>
              {products.length}
            </span>
          </button>

          {availableBrands.map((brand) => {
            const count = products.filter((p) => p.brand === brand).length;
            const isSelected = selectedBrand === brand;
            return (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide shrink-0 transition cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-[#2a201c] text-[#f6f2ec] shadow-sm"
                    : "bg-[#efe9e0]/80 text-[#5c4738] hover:bg-[#efe9e0] hover:text-[#2a201c]"
                }`}
              >
                <span>{brand}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? "bg-white/20 text-white" : "bg-black/5 text-[#8c7361]"}`}>
                  {count}
                </span>
              </button>
            );
          })}

          {(selectedBrand !== "ALL" || searchQuery) && (
            <button
              onClick={() => {
                setSelectedBrand("ALL");
                setSearchQuery("");
                setSortBy("default");
              }}
              className="ml-auto text-xs text-[#8c7361] hover:text-[#2a201c] underline shrink-0 pl-3 font-semibold"
            >
              Reset
            </button>
          )}
        </div>

      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="p-14 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] text-center space-y-4 shadow-sm">
          <p className="font-display text-2xl font-bold text-[#2a201c]">No Pieces Found</p>
          <p className="text-sm text-[#5c4738] max-w-sm mx-auto">
            We couldn't find any piece matching your criteria. Try resetting the filters or request sourcing.
          </p>
          <button
            onClick={() => {
              setSelectedBrand("ALL");
              setSearchQuery("");
              setSortBy("default");
            }}
            className="px-6 py-2.5 rounded-xl bg-[#2a201c] text-[#f6f2ec] text-xs font-bold uppercase hover:bg-[#43342d] transition"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}

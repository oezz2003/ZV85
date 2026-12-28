"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, X, ArrowUpDown, Tag, ArrowLeft, Sparkles } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { Product, Brand } from "@/data/siteData";

interface CollectionViewProps {
  products: Product[];
  title: string;
  subtitle: string;
  badge: string;
  initialBrand?: string;
  initialCategory?: string;
  showCategoryFilter?: boolean;
  showBrandFilter?: boolean;
  brandInfo?: Brand;
}

const DEFAULT_CATEGORIES = ["WATCHES", "BAGS", "JEWELRY", "ACCESSORIES"];

export default function CollectionView({
  products,
  title,
  subtitle,
  badge,
  initialBrand,
  initialCategory,
  showCategoryFilter = true,
  showBrandFilter = true,
  brandInfo,
}: CollectionViewProps) {
  const searchParams = useSearchParams();
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand || "ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || "ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">("default");
  const [allBrands, setAllBrands] = useState<Brand[]>(brandInfo ? [brandInfo] : []);

  useEffect(() => {
    if (brandInfo) return;
    fetch("/api/brands", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setAllBrands(data);
        }
      })
      .catch(console.error);
  }, [brandInfo]);

  useEffect(() => {
    const brandParam = searchParams.get("brand");
    const catParam = searchParams.get("category");
    if (brandParam && !initialBrand) {
      setSelectedBrand(brandParam);
    }
    if (catParam && !initialCategory) {
      setSelectedCategory(catParam.toUpperCase());
    }
  }, [searchParams, initialBrand, initialCategory]);

  // Extract unique brands and categories
  const availableBrands = Array.from(
    new Set(products.map((p) => p.brand).filter(Boolean))
  );
  const availableCategories = Array.from(
    new Set([...DEFAULT_CATEGORIES, ...products.map((p) => p.category).filter(Boolean)])
  );

  // Filter & Sort products
  const filtered = products
    .filter((p) => {
      const matchesBrand =
        selectedBrand === "ALL" || p.brand.toLowerCase() === selectedBrand.toLowerCase();
      const matchesCategory =
        selectedCategory === "ALL" || p.category.toUpperCase() === selectedCategory.toUpperCase();
      const matchesSearch =
        searchQuery === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesBrand && matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "default") return 0;
      const priceA = parseInt(a.price.replace(/[^0-9]/g, "")) || 0;
      const priceB = parseInt(b.price.replace(/[^0-9]/g, "")) || 0;
      return sortBy === "price-asc" ? priceA - priceB : priceB - priceA;
    });

  const hasActiveFilters =
    selectedBrand !== "ALL" || selectedCategory !== "ALL" || searchQuery !== "";

  const resetFilters = () => {
    setSelectedBrand(initialBrand || "ALL");
    setSelectedCategory(initialCategory || "ALL");
    setSearchQuery("");
    setSortBy("default");
  };

  const activeBrandObj =
    selectedBrand !== "ALL"
      ? (brandInfo && brandInfo.name.toLowerCase() === selectedBrand.toLowerCase()
          ? brandInfo
          : allBrands.find((b) => b.name.toLowerCase() === selectedBrand.toLowerCase())) || {
          name: selectedBrand,
          image: filtered[0]?.image || "",
          count: "",
          href: "/brands",
        }
      : null;

  const activeBrandTotalCount =
    selectedBrand !== "ALL"
      ? products.filter((p) => p.brand.toLowerCase() === selectedBrand.toLowerCase()).length
      : 0;

  return (
    <div className="space-y-8">
      {/* Dynamic Brand Hero Showcase (shown when filtered by a specific brand) */}
      {activeBrandObj ? (
        <section className="relative overflow-hidden rounded-3xl bg-[#2a201c] text-[#f6f2ec] border border-[#43342d] shadow-xl">
          <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#c5eef2]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 size-64 rounded-full bg-[#efe9e0]/10 blur-3xl" />

          <div className="relative grid gap-8 p-7 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/brands"
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#c5eef2] hover:text-white transition font-semibold no-underline"
                >
                  <ArrowLeft className="size-3.5" />
                  <span>All Brands</span>
                </Link>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#c5eef2]/15 border border-[#c5eef2]/30 text-[10px] font-bold uppercase tracking-widest text-[#c5eef2]">
                  <Sparkles className="size-3" />
                  <span>Featured Maison</span>
                </span>
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-[#f6f2ec] md:text-6xl">
                {activeBrandObj.name}
              </h1>

              <p className="max-w-xl text-sm sm:text-base text-[#f6f2ec]/80 leading-relaxed">
                Explore {activeBrandTotalCount} curated original{" "}
                {activeBrandTotalCount === 1 ? "piece" : "pieces"} from{" "}
                <strong className="text-[#f6f2ec]">{activeBrandObj.name}</strong>. Use the
                category filters below to refine your selection.
              </p>

              {!brandInfo && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBrand("ALL");
                    setSelectedCategory("ALL");
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f6f2ec] text-[#2a201c] text-xs font-bold uppercase tracking-wider hover:opacity-90 transition cursor-pointer"
                >
                  <X className="size-3.5" />
                  <span>Clear Brand Filter</span>
                </button>
              )}
            </div>

            {activeBrandObj.image && (
              <div className="mx-auto md:mx-0 size-36 sm:size-44 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb]/30 p-5 flex items-center justify-center shadow-lg">
                <img
                  src={activeBrandObj.image}
                  alt={activeBrandObj.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            )}
          </div>
        </section>
      ) : (
        /* Default Header section */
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
      )}

      {/* Control Bar */}
      <div className="bg-[#fdfbf7] border border-[#e2d8cb] rounded-2xl p-4 shadow-sm space-y-4">
        {/* Top Controls: Search + Sort */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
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

          <div className="flex items-center gap-3 justify-between sm:justify-end">
            <span className="text-xs text-[#8c7361] font-medium hidden md:inline">
              {filtered.length} piece{filtered.length === 1 ? "" : "s"} found
            </span>

            <div className="relative inline-flex items-center">
              <ArrowUpDown className="size-3.5 text-[#8c7361] absolute left-3 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "default" | "price-asc" | "price-desc")}
                className="bg-[#efe9e0]/60 border border-[#e2d8cb] rounded-xl pl-8 pr-8 py-2 text-xs font-semibold text-[#2a201c] focus:outline-none focus:border-[#2a201c] cursor-pointer appearance-none"
              >
                <option value="default">Sort by: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        {showCategoryFilter && (
          <div className="pt-3 border-t border-[#e2d8cb]/80 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-xs uppercase font-bold text-[#8c7361] shrink-0 mr-1 flex items-center gap-1.5">
              <Tag className="size-3.5" />
              <span>Category:</span>
            </span>

            <button
              onClick={() => setSelectedCategory("ALL")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide shrink-0 transition cursor-pointer flex items-center gap-1.5 ${
                selectedCategory === "ALL"
                  ? "bg-[#2a201c] text-[#f6f2ec] shadow-sm"
                  : "bg-[#efe9e0]/80 text-[#5c4738] hover:bg-[#efe9e0] hover:text-[#2a201c]"
              }`}
            >
              <span>All</span>
            </button>

            {availableCategories.map((cat) => {
              const count = products.filter(
                (p) =>
                  p.category.toUpperCase() === cat.toUpperCase() &&
                  (selectedBrand === "ALL" || p.brand.toLowerCase() === selectedBrand.toLowerCase())
              ).length;
              const isSelected = selectedCategory.toUpperCase() === cat.toUpperCase();
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide shrink-0 transition cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-[#2a201c] text-[#f6f2ec] shadow-sm"
                      : "bg-[#efe9e0]/80 text-[#5c4738] hover:bg-[#efe9e0] hover:text-[#2a201c]"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected ? "bg-white/20 text-white" : "bg-black/5 text-[#8c7361]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Brand Segmented Pills */}
        {showBrandFilter && (
          <div className="pt-3 border-t border-[#e2d8cb]/80 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-xs uppercase font-bold text-[#8c7361] shrink-0 mr-1 flex items-center gap-1.5">
              <SlidersHorizontal className="size-3.5" />
              <span>Brand:</span>
            </span>

            <button
              onClick={() => setSelectedBrand("ALL")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide shrink-0 transition cursor-pointer flex items-center gap-1.5 ${
                selectedBrand === "ALL"
                  ? "bg-[#2a201c] text-[#f6f2ec] shadow-sm"
                  : "bg-[#efe9e0]/80 text-[#5c4738] hover:bg-[#efe9e0] hover:text-[#2a201c]"
              }`}
            >
              <span>All Brands</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  selectedBrand === "ALL" ? "bg-white/20 text-white" : "bg-black/5 text-[#8c7361]"
                }`}
              >
                {products.length}
              </span>
            </button>

            {availableBrands.map((brand) => {
              const count = products.filter(
                (p) =>
                  p.brand.toLowerCase() === brand.toLowerCase() &&
                  (selectedCategory === "ALL" || p.category.toUpperCase() === selectedCategory.toUpperCase())
              ).length;
              const isSelected = selectedBrand.toLowerCase() === brand.toLowerCase();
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
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected ? "bg-white/20 text-white" : "bg-black/5 text-[#8c7361]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="ml-auto text-xs text-[#8c7361] hover:text-[#2a201c] underline shrink-0 pl-3 font-semibold cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        )}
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
            We couldn&apos;t find any piece matching your criteria. Try resetting the filters or request sourcing.
          </p>
          <button
            onClick={resetFilters}
            className="px-6 py-2.5 rounded-xl bg-[#2a201c] text-[#f6f2ec] text-xs font-bold uppercase hover:bg-[#43342d] transition cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}

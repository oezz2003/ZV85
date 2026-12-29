"use client";

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, BRANDS, FAQS, Product, Brand } from "@/data/siteData";

function brandToSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [brands, setBrands] = useState<Brand[]>(BRANDS);
  const [heroIndex, setHeroIndex] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const newArrivalsRef = useRef<HTMLDivElement>(null);
  const watchesRef = useRef<HTMLDivElement>(null);
  const bagsRef = useRef<HTMLDivElement>(null);
  const jewelryRef = useRef<HTMLDivElement>(null);
  const accessoriesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/products", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      })
      .catch(console.error);

    fetch("/api/brands", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setBrands(data);
        }
      })
      .catch(console.error);
  }, []);

  // Build Hero slides by cycling through categories in order:
  // Watch -> Bag -> Accessory -> Jewelry -> next Watch -> next Bag -> ...
  const heroProducts = (() => {
    const order = ["WATCHES", "BAGS", "ACCESSORIES", "JEWELRY"];
    const extraCats = Array.from(
      new Set(products.map((p) => p.category.toUpperCase()).filter((c) => !order.includes(c)))
    );
    const fullOrder = [...order, ...extraCats];
    const buckets = fullOrder
      .map((cat) => products.filter((p) => p.category.toUpperCase() === cat))
      .filter((list) => list.length > 0);

    const interleaved: Product[] = [];
    const maxLen = buckets.reduce((max, b) => Math.max(max, b.length), 0);
    for (let i = 0; i < maxLen && interleaved.length < 8; i++) {
      for (const bucket of buckets) {
        if (bucket[i] && interleaved.length < 8) {
          interleaved.push(bucket[i]);
        }
      }
    }
    return interleaved.length > 0 ? interleaved : products.slice(0, 8);
  })();
  const activeHeroIdx = heroIndex % Math.max(heroProducts.length, 1);
  const activeHero = heroProducts[activeHeroIdx] || products[0];

  useEffect(() => {
    if (heroProducts.length <= 1 || isHeroPaused) return;
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroProducts.length);
    }, 4800);
    return () => clearInterval(interval);
  }, [heroProducts.length, isHeroPaused]);

  const newArrivals = products.slice(0, 6);
  const watches = products.filter((p) => p.category === "WATCHES");
  const bags = products.filter((p) => p.category === "BAGS");
  const jewelry = products.filter((p) => p.category === "JEWELRY");
  const accessories = products.filter((p) => p.category === "ACCESSORIES");

  const scrollLeft = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f6f2ec] text-[#2a201c]">
      <Header />

      <main className="bg-[#f6f2ec]">
        {/* 1. Hero Section with Silky Cross-Fade Product Showcase */}
        <section
          data-hero-section
          className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-10 pb-20 md:grid-cols-2 md:px-6 md:pt-16 md:pb-28 bg-[#f6f2ec]"
        >
          <div className="hero-copy hero-stagger">
            <p className="text-sm font-semibold tracking-[0.22em] text-muted uppercase">
              Curated online luxury
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl md:text-7xl">
              Your dream piece, sourced.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-pretty text-muted">
              We buy, sell, and source watches, bags, accessories, and jewelry. 100% original pieces only.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-card bg-accent px-7 text-sm font-semibold tracking-wide text-accent-ink uppercase no-underline transition duration-300 hover:opacity-90"
                href="/collections/all"
              >
                Shop the collection
                <ArrowRight className="size-4" />
              </Link>
              {activeHero && (
                <Link
                  className="font-semibold underline decoration-line underline-offset-4 hover:decoration-ink line-clamp-1 transition-opacity duration-500"
                  href={activeHero.href}
                >
                  View {activeHero.name}
                </Link>
              )}
            </div>
          </div>

          <div
            className="hero-visual hero-visual-enter space-y-4"
            onMouseEnter={() => setIsHeroPaused(true)}
            onMouseLeave={() => setIsHeroPaused(false)}
          >
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-card bg-card border border-line shadow-lg">
              {heroProducts.map((item, idx) => {
                const isActive = idx === activeHeroIdx;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-hidden={!isActive}
                    tabIndex={isActive ? 0 : -1}
                    className={`hero-slide absolute inset-0 flex flex-col items-center justify-center p-6 no-underline group ${
                      isActive ? "hero-slide-active" : "hero-slide-inactive"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-[82%] max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="hero-caption absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#2a201c]/90 via-[#2a201c]/55 to-transparent p-5 text-[#f6f2ec]">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#c5eef2] font-semibold">
                        {item.category} • {item.brand} • {item.price}
                      </p>
                      <p className="mt-1 font-display text-lg sm:text-xl font-semibold leading-snug line-clamp-2">
                        {item.name}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>

            {heroProducts.length > 1 && (
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 overflow-hidden">
                  {heroProducts.map((item, idx) => {
                    const isActive = idx === activeHeroIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setHeroIndex(idx)}
                        aria-label={`Show ${item.name}`}
                        className={`relative h-2 overflow-hidden rounded-full transition-all duration-500 cursor-pointer ${
                          isActive
                            ? "w-9 bg-[#d7ccc0]"
                            : "w-2 bg-[#c9bdb0] hover:bg-[#8c7361]"
                        }`}
                      >
                        {isActive && !isHeroPaused && (
                          <span
                            key={`${activeHeroIdx}-${isHeroPaused}`}
                            className="hero-progress-bar absolute inset-0 rounded-full bg-[#2a201c]"
                          />
                        )}
                        {isActive && isHeroPaused && (
                          <span className="absolute inset-0 rounded-full bg-[#2a201c]" />
                        )}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setHeroIndex((prev) => (prev - 1 + heroProducts.length) % heroProducts.length)
                    }
                    className="inline-flex size-9 items-center justify-center rounded-card border border-line bg-paper text-ink transition hover:bg-card cursor-pointer"
                    aria-label="Previous featured piece"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroIndex((prev) => (prev + 1) % heroProducts.length)}
                    className="inline-flex size-9 items-center justify-center rounded-card border border-line bg-paper text-ink transition hover:bg-card cursor-pointer"
                    aria-label="Next featured piece"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 2. Just In / New Arrivals Carousel */}
        <div className="border-t border-line">
          <section className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-28">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="text-sm tracking-[0.22em] text-muted uppercase font-semibold">
                  Just in
                </p>
                <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
                  New arrivals
                </h2>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden justify-end gap-2 md:flex">
                  <button
                    type="button"
                    onClick={() => scrollLeft(newArrivalsRef)}
                    className="inline-flex size-11 items-center justify-center rounded-card border border-line bg-paper text-ink transition duration-300 hover:bg-card cursor-pointer"
                    aria-label="Previous pieces"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRight(newArrivalsRef)}
                    className="inline-flex size-11 items-center justify-center rounded-card border border-line bg-paper text-ink transition duration-300 hover:bg-card cursor-pointer"
                    aria-label="Next pieces"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </div>
                <Link
                  className="text-sm tracking-wide text-muted uppercase no-underline hover:text-ink font-semibold"
                  href="/collections/all"
                >
                  All pieces
                </Link>
              </div>
            </div>

            <div
              ref={newArrivalsRef}
              className="carousel-track mt-12 flex gap-6 overflow-x-auto pt-1 pb-4 snap-x"
            >
              {newArrivals.map((product) => (
                <div
                  key={product.id}
                  className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 3. A Named Sourcer Statement */}
        <div className="border-t border-line">
          <section className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-28">
            <div className="grid gap-10 md:grid-cols-2 md:items-center">
              <h2 className="font-display text-4xl leading-tight font-semibold tracking-tight text-balance md:text-5xl">
                A named sourcer, not a feed of “authentic” claims
              </h2>
              <ul className="divide-y divide-line border-y border-line">
                <li className="flex items-start gap-4 py-5 text-lg">
                  <Check className="mt-1 size-5 shrink-0 text-ink" />
                  Every listed piece is original. Nothing replica.
                </li>
                <li className="flex items-start gap-4 py-5 text-lg">
                  <Check className="mt-1 size-5 shrink-0 text-ink" />
                  If we do not have it, we source it.
                </li>
                <li className="flex items-start gap-4 py-5 text-lg">
                  <Check className="mt-1 size-5 shrink-0 text-ink" />
                  The photos are of the piece you receive.
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* 4. Limited Production Highlight */}
        <section className="bg-ink text-paper">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-6 md:py-28">
            <Link
              className="product-card block no-underline group p-6 rounded-card bg-paper/5"
              href="/products/disco-onyx"
            >
              <img
                src="https://assets-2-prod.whop.com/public/uploads/2026-09-30/b6647ed0-65dd-4c07-905a-4e5be33287f0/image.webp"
                alt="Furlan Marri Disco Onyx Diamonds Limited Production"
                className="aspect-square w-full rounded-card object-contain transition duration-500 group-hover:scale-[1.03]"
              />
            </Link>
            <div>
              <p className="text-sm tracking-[0.22em] text-paper/70 uppercase font-semibold">
                Limited production
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
                Furlan Marri Disco Onyx Diamonds Limited Production
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/80">
                A modern Disco Volante in Black Onyx stone dial with Baguette cut diamonds &amp; a 38mm case, powered by a manually wound Peseux 7001 movement. All the bridges on this movement have been redesigned and entirely finished by hand in Geneva. One leather strap and one steel mesh bracelet are included with the watch.
              </p>
              <p className="mt-4 font-display text-3xl">Price on Request</p>
              <Link
                className="mt-8 inline-flex min-h-12 items-center rounded-card bg-paper px-7 text-sm font-semibold tracking-wide text-ink uppercase no-underline transition duration-300 hover:opacity-90"
                href="/products/disco-onyx"
              >
                View the watch
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Featured Watches Carousel */}
        <section className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-28">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-sm tracking-[0.22em] text-muted uppercase font-semibold">
                Featured
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
                Watches
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden justify-end gap-2 md:flex">
                <button
                  type="button"
                  onClick={() => scrollLeft(watchesRef)}
                  className="inline-flex size-11 items-center justify-center rounded-card border border-line bg-paper text-ink transition duration-300 hover:bg-card cursor-pointer"
                  aria-label="Previous watches"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRight(watchesRef)}
                  className="inline-flex size-11 items-center justify-center rounded-card border border-line bg-paper text-ink transition duration-300 hover:bg-card cursor-pointer"
                  aria-label="Next watches"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
              <Link
                className="text-sm tracking-wide text-muted uppercase no-underline hover:text-ink font-semibold"
                href="/collections/watches"
              >
                All watches
              </Link>
            </div>
          </div>
          <div
            ref={watchesRef}
            className="carousel-track mt-12 flex gap-6 overflow-x-auto pt-1 pb-4 snap-x"
          >
            {watches.map((watch) => (
              <div
                key={watch.id}
                className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
              >
                <ProductCard product={watch} />
              </div>
            ))}
          </div>
        </section>

        {/* 6. Shop By Brand — Infinite Marquee Showcase */}
        <div className="border-t border-line overflow-hidden">
          <section className="py-20 md:py-28">
            <div className="mx-auto max-w-6xl px-5 md:px-6 flex items-end justify-between gap-6">
              <div>
                <p className="text-sm tracking-[0.22em] text-muted uppercase font-semibold">
                  Curated maisons
                </p>
                <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
                  Shop by brand
                </h2>
              </div>
              <Link
                className="text-sm tracking-wide text-muted uppercase no-underline hover:text-ink font-semibold shrink-0"
                href="/brands"
              >
                View all brands
              </Link>
            </div>

            {brands.length > 0 && (
              <div className="brand-marquee-wrapper relative mt-12 overflow-hidden">
                {/* Soft gradient edge fades */}
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 md:w-28 bg-gradient-to-r from-[#f6f2ec] to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 md:w-28 bg-gradient-to-l from-[#f6f2ec] to-transparent" />

                <div className="brand-marquee-track gap-6 px-3">
                  {(brands.length >= 6 ? [...brands, ...brands] : [...brands, ...brands, ...brands, ...brands]).map((brand, idx) => {
                    const countNum = products.filter(
                      (p) => p.brand.toLowerCase() === brand.name.toLowerCase()
                    ).length;
                    const countLabel =
                      countNum > 0
                        ? `${countNum} ${countNum === 1 ? "piece" : "pieces"}`
                        : brand.count;
                    return (
                      <Link
                        key={`${brand.name}-${idx}`}
                        className="group w-52 sm:w-64 shrink-0 rounded-2xl bg-[#fdfbf7] border border-line p-4 sm:p-5 text-center text-ink no-underline shadow-sm transition duration-400 hover:-translate-y-1 hover:border-ink"
                        href={`/brands/${brandToSlug(brand.name)}`}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-card p-4 flex items-center justify-center">
                          <img
                            src={brand.image}
                            alt={brand.name}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-4 font-display text-xl font-semibold">{brand.name}</p>
                        <p className="mt-1 text-xs text-muted uppercase tracking-wider">
                          {countLabel}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        </div>

        {/* 7. Bags Carousel */}
        <div className="border-t border-line">
          <section className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-28">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
                  Bags
                </h2>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden justify-end gap-2 md:flex">
                  <button
                    type="button"
                    onClick={() => scrollLeft(bagsRef)}
                    className="inline-flex size-11 items-center justify-center rounded-card border border-line bg-paper text-ink transition duration-300 hover:bg-card cursor-pointer"
                    aria-label="Previous pieces"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRight(bagsRef)}
                    className="inline-flex size-11 items-center justify-center rounded-card border border-line bg-paper text-ink transition duration-300 hover:bg-card cursor-pointer"
                    aria-label="Next pieces"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </div>
                <Link
                  className="text-sm tracking-wide text-muted uppercase no-underline hover:text-ink font-semibold"
                  href="/collections/bags"
                >
                  All bags
                </Link>
              </div>
            </div>

            <div
              ref={bagsRef}
              className="carousel-track mt-12 flex gap-6 overflow-x-auto pt-1 pb-4 snap-x"
            >
              {bags.map((bag) => (
                <div
                  key={bag.id}
                  className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
                >
                  <ProductCard product={bag} />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 7b. Jewelry Carousel */}
        <div className="border-t border-line">
          <section className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-28">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="text-sm tracking-[0.22em] text-muted uppercase font-semibold">
                  Fine collection
                </p>
                <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
                  Jewelry
                </h2>
              </div>
              <div className="flex items-center gap-4">
                {jewelry.length > 0 && (
                  <div className="hidden justify-end gap-2 md:flex">
                    <button
                      type="button"
                      onClick={() => scrollLeft(jewelryRef)}
                      className="inline-flex size-11 items-center justify-center rounded-card border border-line bg-paper text-ink transition duration-300 hover:bg-card cursor-pointer"
                      aria-label="Previous jewelry"
                    >
                      <ChevronLeft className="size-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollRight(jewelryRef)}
                      className="inline-flex size-11 items-center justify-center rounded-card border border-line bg-paper text-ink transition duration-300 hover:bg-card cursor-pointer"
                      aria-label="Next jewelry"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                  </div>
                )}
                <Link
                  className="text-sm tracking-wide text-muted uppercase no-underline hover:text-ink font-semibold"
                  href="/collections/jewelry"
                >
                  All jewelry
                </Link>
              </div>
            </div>

            {jewelry.length > 0 ? (
              <div
                ref={jewelryRef}
                className="carousel-track mt-12 flex gap-6 overflow-x-auto pt-1 pb-4 snap-x"
              >
                {jewelry.map((item) => (
                  <div
                    key={item.id}
                    className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
                  >
                    <ProductCard product={item} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-card border border-line bg-paper/70 p-8 text-center">
                <p className="font-display text-2xl font-semibold">Curated on request</p>
                <p className="mt-2 text-sm text-muted max-w-md mx-auto">
                  Fine jewelry drops are sourced individually. Browse the collection or message us to source your piece.
                </p>
                <Link
                  href="/collections/jewelry"
                  className="mt-5 inline-flex min-h-11 items-center rounded-card bg-ink px-6 text-xs font-semibold tracking-wide text-paper uppercase no-underline hover:opacity-90 transition"
                >
                  Explore Jewelry
                </Link>
              </div>
            )}
          </section>
        </div>

        {/* 7c. Accessories Carousel */}
        <div className="border-t border-line">
          <section className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-28">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="text-sm tracking-[0.22em] text-muted uppercase font-semibold">
                  Finishing pieces
                </p>
                <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
                  Accessories
                </h2>
              </div>
              <div className="flex items-center gap-4">
                {accessories.length > 0 && (
                  <div className="hidden justify-end gap-2 md:flex">
                    <button
                      type="button"
                      onClick={() => scrollLeft(accessoriesRef)}
                      className="inline-flex size-11 items-center justify-center rounded-card border border-line bg-paper text-ink transition duration-300 hover:bg-card cursor-pointer"
                      aria-label="Previous accessories"
                    >
                      <ChevronLeft className="size-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollRight(accessoriesRef)}
                      className="inline-flex size-11 items-center justify-center rounded-card border border-line bg-paper text-ink transition duration-300 hover:bg-card cursor-pointer"
                      aria-label="Next accessories"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                  </div>
                )}
                <Link
                  className="text-sm tracking-wide text-muted uppercase no-underline hover:text-ink font-semibold"
                  href="/collections/accessories"
                >
                  All accessories
                </Link>
              </div>
            </div>

            {accessories.length > 0 ? (
              <div
                ref={accessoriesRef}
                className="carousel-track mt-12 flex gap-6 overflow-x-auto pt-1 pb-4 snap-x"
              >
                {accessories.map((item) => (
                  <div
                    key={item.id}
                    className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
                  >
                    <ProductCard product={item} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-card border border-line bg-paper/70 p-8 text-center">
                <p className="font-display text-2xl font-semibold">Curated on request</p>
                <p className="mt-2 text-sm text-muted max-w-md mx-auto">
                  Luxury eyewear, wallets, and designer accents are sourced on request.
                </p>
                <Link
                  href="/collections/accessories"
                  className="mt-5 inline-flex min-h-11 items-center rounded-card bg-ink px-6 text-xs font-semibold tracking-wide text-paper uppercase no-underline hover:opacity-90 transition"
                >
                  Explore Accessories
                </Link>
              </div>
            )}
          </section>
        </div>

        {/* 8. How a piece reaches you */}
        <section id="source" className="bg-card">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-28">
            <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
              How a piece reaches you
            </h2>
            <ol className="mt-12 grid gap-x-12 md:grid-cols-2">
              <li className="flex gap-6 border-t border-line py-7">
                <span className="font-display text-2xl tabular-nums">01</span>
                <div>
                  <h3 className="text-lg font-semibold">See what is in now</h3>
                  <p className="mt-1 text-muted">
                    Watches and bags photographed as they are, priced in the currency they sell in.
                  </p>
                </div>
              </li>
              <li className="flex gap-6 border-t border-line py-7">
                <span className="font-display text-2xl tabular-nums">02</span>
                <div>
                  <h3 className="text-lg font-semibold">Ask us to source the rest</h3>
                  <p className="mt-1 text-muted">
                    A reference, a wishlist, a screenshot. We buy, sell, and source.
                  </p>
                </div>
              </li>
              <li className="flex gap-6 border-t border-line py-7">
                <span className="font-display text-2xl tabular-nums">03</span>
                <div>
                  <h3 className="text-lg font-semibold">Confirm it is original</h3>
                  <p className="mt-1 text-muted">
                    Condition notes sit on the listing. Questions go to Instagram before you pay.
                  </p>
                </div>
              </li>
              <li className="flex gap-6 border-t border-line py-7">
                <span className="font-display text-2xl tabular-nums">04</span>
                <div>
                  <h3 className="text-lg font-semibold">We pack from Cairo</h3>
                  <p className="mt-1 text-muted">
                    Orders ship from Egypt. Message us for timing on the piece you want.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* 9. Cairo / Abdelrahman Al-Hashimi About Section */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[0.8fr_1fr] md:px-6 md:py-28">
          <img
            src="https://assets-2-prod.whop.com/public/uploads/2026-09-28/f25c8b71-b244-4f7f-ba0f-50082b32dbfc/image.png"
            alt="Abdelrahman Al-Hashimi"
            className="aspect-square w-full max-w-sm rounded-card object-cover border border-line"
          />
          <div>
            <p className="text-sm font-semibold tracking-[0.22em] text-muted uppercase">
              Cairo
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
              Abdelrahman Al-Hashimi
            </h2>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-muted">
              ZV85 Boutique is a Cairo shop run by Abdelrahman Al-Hashimi. We buy, sell, and source watches, bags, and jewelry. If the piece you want is not on this site, ask. If it is, the photos and the price are of that piece.
            </p>
            <Link
              className="mt-8 inline-block font-semibold underline decoration-line underline-offset-4 hover:decoration-ink"
              href="/pages/about-us"
            >
              About the boutique
            </Link>
          </div>
        </section>

        {/* 10. FAQ Section */}
        <section id="faq" className="mx-auto max-w-3xl px-5 pb-20 md:px-6 md:pb-28">
          <h2 className="font-display text-4xl font-semibold tracking-tight">
            Questions
          </h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {FAQS.map((faq, index) => (
              <details key={index} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                  {faq.question}
                  <span className="text-2xl text-muted transition group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-prose text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* 11. We Buy / Sell Section */}
        <div className="border-t border-line">
          <section className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 md:flex-row md:items-center md:justify-between md:px-6">
            <div>
              <p className="text-sm tracking-[0.22em] text-muted uppercase font-semibold">
                We buy
              </p>
              <h2 className="mt-3 max-w-xl font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
                Your Piece. Our Boutique.
              </h2>
              <p className="mt-4 max-w-md text-lg text-muted">
                Have an original watch, bag, or jewel to sell? Submit it for review. A submission is not an acceptance.
              </p>
            </div>
            <Link
              className="inline-flex min-h-12 items-center rounded-card bg-accent px-7 text-sm font-semibold tracking-wide text-accent-ink uppercase no-underline transition duration-300 hover:opacity-90"
              href="/pages/sell-with-us"
            >
              Submit Your Piece
            </Link>
          </section>
        </div>

        {/* 12. Call to Action */}
        <section className="bg-ink text-paper">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 md:flex-row md:items-center md:justify-between md:px-6">
            <h2 className="max-w-xl font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
              Have a piece in mind? We will look for it.
            </h2>
            <div className="flex flex-wrap gap-4">
              <Link
                className="inline-flex min-h-12 items-center rounded-card bg-paper px-7 text-sm font-semibold tracking-wide text-ink uppercase no-underline transition duration-300 hover:opacity-90"
                href="/collections/all"
              >
                Shop now
              </Link>
              <a
                href="https://www.instagram.com/zv85.boutique"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center rounded-card border border-paper/40 px-7 text-sm font-semibold tracking-wide uppercase no-underline transition duration-300 hover:bg-paper/10"
              >
                Instagram
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

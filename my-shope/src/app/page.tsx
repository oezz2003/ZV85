"use client";

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, BRANDS, FAQS, Product, Brand } from "@/data/siteData";

export default function Home() {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [brands, setBrands] = useState<Brand[]>(BRANDS);
  const newArrivalsRef = useRef<HTMLDivElement>(null);
  const bagsRef = useRef<HTMLDivElement>(null);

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

  const newArrivals = products.slice(0, 4);
  const watches = products.filter((p) => p.category === "WATCHES");
  const bags = products.filter((p) => p.category === "BAGS");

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
        {/* 1. Hero Section */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-10 pb-20 md:grid-cols-2 md:px-6 md:pt-16 md:pb-28 bg-[#f6f2ec]">
          <div className="hero-copy">
            <p className="text-sm font-semibold tracking-[0.22em] text-muted uppercase">
              Cairo boutique
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] font-semibold tracking-tight text-balance md:text-7xl">
              Your dream piece, sourced.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-pretty text-muted">
              We buy, sell, and source watches, bags, and jewelry. 100% original pieces only.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-card bg-accent px-7 text-sm font-semibold tracking-wide text-accent-ink uppercase no-underline transition duration-300 hover:opacity-90"
                href="/collections/all"
              >
                Shop the collection
                <ArrowRight className="size-4" />
              </Link>
              <Link
                className="font-semibold underline decoration-line underline-offset-4 hover:decoration-ink"
                href="/products/grande-classique-l45230976"
              >
                See Longines La Grande Classique Diamond L45230976 29MM
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <Link
              className="relative block no-underline group"
              href="/products/grande-classique-l45230976"
            >
              <div className="relative aspect-4/5 w-full overflow-hidden rounded-card bg-card border border-line p-6 flex items-center justify-center">
                <img
                  src="https://assets-2-prod.whop.com/public/uploads/2026-09-30/550a34b9-9dba-4701-b56b-5eeaa1a907bf/image.webp"
                  alt="Longines La Grande Classique Diamond L45230976 29MM"
                  className="max-h-full max-w-full object-contain transition duration-700 group-hover:scale-105"
                />
              </div>
            </Link>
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
              <p className="mt-4 font-display text-3xl">Contact us</p>
              <Link
                className="mt-8 inline-flex min-h-12 items-center rounded-card bg-paper px-7 text-sm font-semibold tracking-wide text-ink uppercase no-underline transition duration-300 hover:opacity-90"
                href="/products/disco-onyx"
              >
                View the watch
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Featured Watches Grid */}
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
            <Link
              className="text-sm tracking-wide text-muted uppercase no-underline hover:text-ink font-semibold"
              href="/collections/watches"
            >
              All watches
            </Link>
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {watches.map((watch) => (
              <ProductCard key={watch.id} product={watch} />
            ))}
          </div>
        </section>

        {/* 6. Shop By Brand Section */}
        <div className="border-t border-line">
          <section className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-28">
            <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
              Shop by brand
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {brands.map((brand) => {
                const countNum = products.filter(
                  (p) => p.brand.toLowerCase() === brand.name.toLowerCase()
                ).length;
                const countLabel =
                  countNum > 0
                    ? `${countNum} ${countNum === 1 ? "piece" : "pieces"} in now`
                    : brand.count;
                return (
                  <Link
                    key={brand.name}
                    className="product-card group block text-ink no-underline"
                    href={brand.href}
                  >
                    <div className="product-card-media aspect-[4/3] overflow-hidden rounded-card bg-card p-4 flex items-center justify-center">
                      <img
                        src={brand.image}
                        alt={brand.name}
                        loading="lazy"
                        className="size-full object-contain transition duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-4 font-display text-2xl">{brand.name}</p>
                    <p className="mt-1 text-sm text-muted">{countLabel}</p>
                  </Link>
                );
              })}
            </div>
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

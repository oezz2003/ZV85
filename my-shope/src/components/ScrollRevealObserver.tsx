"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Animate individual headings/cards/items rather than wrapping entire tall <section> containers
const REVEAL_SELECTOR = [
  "main section h2",
  "main .product-card",
  "main ol > li",
  "main ul.divide-y > li",
  "footer > div > div",
].join(", ");

export default function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const revealIfInView = (el: HTMLElement) => {
      if (el.classList.contains("is-revealed")) return true;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60) {
        el.classList.add("is-revealed");
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            const el = entry.target as HTMLElement;
            el.classList.add("is-revealed");
            observer.unobserve(el);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px 40px 0px",
      }
    );

    const registerElements = () => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
      const parentCounters = new WeakMap<Element, number>();

      nodes.forEach((el) => {
        if (el.closest("[data-hero-section]")) return;
        if (el.dataset.revealBound === "true") {
          revealIfInView(el);
          return;
        }

        el.dataset.revealBound = "true";
        const parent = el.parentElement;
        if (parent) {
          const count = parentCounters.get(parent) || 0;
          parentCounters.set(parent, count + 1);
          const delayMs = Math.min((count % 6) * 70, 350);
          if (delayMs > 0) {
            el.style.transitionDelay = `${delayMs}ms`;
          }
        }

        el.classList.add("scroll-reveal");
        if (!revealIfInView(el)) {
          observer.observe(el);
        }
      });
    };

    const handleScroll = () => {
      document
        .querySelectorAll<HTMLElement>(".scroll-reveal:not(.is-revealed)")
        .forEach((el) => {
          if (revealIfInView(el)) {
            observer.unobserve(el);
          }
        });
    };

    registerElements();

    const mutationObserver = new MutationObserver(() => {
      registerElements();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    const safetyTimer = setTimeout(() => {
      handleScroll();
    }, 450);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      clearTimeout(safetyTimer);
    };
  }, [pathname]);

  return null;
}

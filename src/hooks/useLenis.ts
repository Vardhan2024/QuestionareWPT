import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;

export function getLenis() {
  return lenisInstance;
}

export function scrollToPageTop(immediate = true) {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { immediate });
    return;
  }
  window.scrollTo(0, 0);
}

const NAV_OFFSET = -96;

/** Softer ease for anchor / scroll-to jumps only */
const SCROLL_TO_EASE = (t: number) => 1 - (1 - t) ** 3;

const LENIS_OPTIONS = {
  lerp: 0.1,
  wheelMultiplier: 1,
  touchMultiplier: 1,
  smoothWheel: true,
} as const;

function scrollToHash(href: string) {
  if (href === "#" || href === "") {
    scrollToPageTop(false);
    return;
  }
  const target = document.querySelector<HTMLElement>(href);
  if (!target) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset: NAV_OFFSET,
      duration: 1.35,
      easing: SCROLL_TO_EASE,
    });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

export function useLenis(active: boolean) {
  useEffect(() => {
    if (!active) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis(LENIS_OPTIONS);
    lenisInstance = lenis;
    window.dispatchEvent(new Event("lenis:ready"));

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onLenisScroll);

    const tick = (time: number) => {
      // GSAP ticker time is seconds; Lenis raf() expects milliseconds
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as Element).closest<HTMLAnchorElement>("a[href^='#']");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;
      const isHashOnly = href.startsWith("#");
      if (!isHashOnly) return;
      const el = href === "#" ? null : document.querySelector(href);
      if (href !== "#" && !el) return;
      e.preventDefault();
      scrollToHash(href);
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      lenis.off("scroll", onLenisScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, [active]);
}

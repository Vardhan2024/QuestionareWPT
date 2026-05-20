import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useSectionReveal(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(".directors, .approach, .cta-band", { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const sections = [".directors", ".approach", ".cta-band"];

      sections.forEach((selector) => {
        const el = document.querySelector(selector);
        if (!el) return;

        gsap.set(el, { opacity: 0, y: 40 });

        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            once: true,
          },
        });
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => ctx.revert();
  }, [enabled]);
}

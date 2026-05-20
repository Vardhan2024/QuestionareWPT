import { useCallback, useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export type HomeRevealCallbacks = {
  /** Fires once hero copy + visual entrance has finished */
  onHeroComplete?: () => void;
  /** Fires after the overview (impact) band has entered — safe to enable scroll sections */
  onPageReady?: () => void;
};

export function useHomeReveal() {
  const rootRef = useRef<HTMLDivElement>(null);
  const playedRef = useRef(false);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.set(".nav", { opacity: 0, y: -28 });
    gsap.set(".hero [data-reveal]", { opacity: 0, y: 36 });
    gsap.set(".hero__visual", { opacity: 0, y: 48, scale: 0.96 });
    gsap.set(".impact-band", { opacity: 0 });
    gsap.set(".impact-band__intro", { opacity: 0, y: 36 });
    gsap.set(".impact-flow__card", { opacity: 0, y: 28, scale: 0.97 });
  }, []);

  const playReveal = useCallback((callbacks?: HomeRevealCallbacks) => {
    if (playedRef.current || !rootRef.current) return;
    playedRef.current = true;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(
        rootRef.current.querySelectorAll(
          "[data-reveal], .nav, .hero__visual, .impact-band, .impact-band__intro, .impact-flow__card"
        ),
        {
          opacity: 1,
          y: 0,
          scale: 1,
        }
      );
      callbacks?.onHeroComplete?.();
      callbacks?.onPageReady?.();
      window.dispatchEvent(new CustomEvent("impact-band:entered"));
      return;
    }

    gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(".nav", { opacity: 1, y: 0, duration: 0.45 }, 0)
        .to(
          ".hero [data-reveal]",
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.06,
          },
          0.04
        )
        .to(
          ".hero__visual",
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            ease: "power2.out",
          },
          0.12
        )
        .call(() => callbacks?.onHeroComplete?.())
        .to(
          ".impact-band",
          {
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
          },
          "+=0.18"
        )
        .to(
          ".impact-band__intro",
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .call(() => {
          callbacks?.onPageReady?.();
          window.dispatchEvent(new CustomEvent("impact-band:entered"));
        });
    }, rootRef);
  }, []);

  return { rootRef, playReveal };
}

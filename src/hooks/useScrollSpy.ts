import { useEffect, useState } from "react";
import { getLenis } from "./useLenis";

const SECTIONS = [
  { id: "top", el: () => document.querySelector(".hero") },
  { id: "overview", el: () => document.getElementById("overview") },
  { id: "directors", el: () => document.getElementById("directors") },
  { id: "approach", el: () => document.getElementById("approach") },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export function useScrollSpy() {
  const [active, setActive] = useState<SectionId>("top");

  useEffect(() => {
    const onScroll = () => {
      const offset = window.innerHeight * 0.35;
      let current: SectionId = "top";

      for (const section of SECTIONS) {
        const node = section.el();
        if (!node) continue;
        const top = node.getBoundingClientRect().top;
        if (top <= offset) current = section.id;
      }

      setActive(current);
    };

    let unbind: (() => void) | undefined;

    const bind = () => {
      unbind?.();
      const lenis = getLenis();
      if (lenis) {
        lenis.on("scroll", onScroll);
        unbind = () => lenis.off("scroll", onScroll);
      } else {
        window.addEventListener("scroll", onScroll, { passive: true });
        unbind = () => window.removeEventListener("scroll", onScroll);
      }
    };

    bind();
    onScroll();
    window.addEventListener("lenis:ready", bind);

    return () => {
      window.removeEventListener("lenis:ready", bind);
      unbind?.();
    };
  }, []);

  return active;
}

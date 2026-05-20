import { useEffect, type RefObject } from "react";
import gsap from "gsap";

type Point = { x: number; y: number };
type Rect = ReturnType<typeof getRelativeRect>;

function getRelativeRect(el: HTMLElement, container: HTMLElement) {
  const c = container.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  return {
    left: r.left - c.left,
    top: r.top - c.top,
    right: r.right - c.left,
    bottom: r.bottom - c.top,
  };
}

/** Card border centerline — particle center rides exactly on the edge */
function cardBorderPoints(rect: Rect): { l: number; t: number; r: number; b: number; midY: number; midX: number } {
  return {
    l: rect.left,
    t: rect.top,
    r: rect.right,
    b: rect.bottom,
    midY: (rect.top + rect.bottom) / 2,
    midX: (rect.left + rect.right) / 2,
  };
}

/** One clockwise lap on the border, ending at the right-edge midpoint */
function cardOrbitToExit(rect: Rect, samples = 12): Point[] {
  const { l, t, r, b, midY } = cardBorderPoints(rect);
  const n = samples;
  const pts: Point[] = [{ x: r, y: midY }];

  for (let i = 1; i <= n; i++) pts.push({ x: r, y: midY + ((b - midY) * i) / n });
  for (let i = 1; i <= n; i++) pts.push({ x: r - ((r - l) * i) / n, y: b });
  for (let i = 1; i <= n; i++) pts.push({ x: l, y: b - ((b - t) * i) / n });
  for (let i = 1; i <= n; i++) pts.push({ x: l + ((r - l) * i) / n, y: t });
  for (let i = 1; i <= n; i++) pts.push({ x: r, y: t + ((midY - t) * i) / n });

  return pts;
}

/** Full clockwise lap from left-edge midpoint */
function cardOrbitFromEntry(rect: Rect, samples = 12): Point[] {
  const { l, t, r, b, midY } = cardBorderPoints(rect);
  const n = samples;
  const pts: Point[] = [{ x: l, y: midY }];

  for (let i = 1; i <= n; i++) pts.push({ x: l, y: midY + ((b - midY) * i) / n });
  for (let i = 1; i <= n; i++) pts.push({ x: l + ((r - l) * i) / n, y: b });
  for (let i = 1; i <= n; i++) pts.push({ x: r, y: b - ((b - t) * i) / n });
  for (let i = 1; i <= n; i++) pts.push({ x: r - ((r - l) * i) / n, y: t });
  for (let i = 1; i <= n; i++) pts.push({ x: l, y: t + ((midY - t) * i) / n });

  return pts;
}

function bridgePath(from: Point, to: Point, steps = 20): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    pts.push({ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t });
  }
  return pts;
}

function tweenAlongPoints(target: HTMLElement, points: Point[], duration: number, ease = "none") {
  if (points.length < 2) return gsap.timeline();
  const seg = duration / (points.length - 1);
  const tl = gsap.timeline();
  points.forEach((p, i) => {
    if (i === 0) {
      tl.set(target, { x: p.x, y: p.y });
    } else {
      tl.to(target, { x: p.x, y: p.y, duration: seg, ease });
    }
  });
  return tl;
}

type Refs = {
  section: RefObject<HTMLElement | null>;
  stage: RefObject<HTMLDivElement | null>;
  cardA: RefObject<HTMLElement | null>;
  cardB: RefObject<HTMLElement | null>;
  bridgeSvg: RefObject<SVGSVGElement | null>;
  bridgeLine: RefObject<SVGLineElement | null>;
  particle: RefObject<HTMLDivElement | null>;
};

export function useImpactParticleFlow(refs: Refs) {
  useEffect(() => {
    const sectionEl = refs.section.current;
    const stageEl = refs.stage.current;
    const cardAEl = refs.cardA.current;
    const cardBEl = refs.cardB.current;
    const svgEl = refs.bridgeSvg.current;
    const lineEl = refs.bridgeLine.current;
    const particleEl = refs.particle.current;

    if (!sectionEl || !stageEl || !cardAEl || !cardBEl || !svgEl || !lineEl || !particleEl) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setActive = (card: HTMLElement | null) => {
      cardAEl.classList.toggle("impact-flow__card--active", card === cardAEl);
      cardBEl.classList.toggle("impact-flow__card--active", card === cardBEl);
    };

    if (prefersReduced) {
      gsap.set(".impact-band__intro", { opacity: 1, y: 0 });
      gsap.set([cardAEl, cardBEl], { opacity: 1, y: 0, scale: 1 });
      gsap.set(particleEl, { opacity: 0 });
      setActive(null);
      return;
    }

    let removeResize: (() => void) | undefined;
    let introPlayed: gsap.core.Timeline | null = null;
    let loopTl: gsap.core.Timeline | null = null;
    let started = false;

    const layoutSvg = () => {
      const w = stageEl.offsetWidth;
      const h = stageEl.offsetHeight;
      svgEl.setAttribute("width", String(w));
      svgEl.setAttribute("height", String(h));
      svgEl.setAttribute("viewBox", `0 0 ${w} ${h}`);
    };

    const getGeometry = () => {
      const rectA = getRelativeRect(cardAEl, stageEl);
      const rectB = getRelativeRect(cardBEl, stageEl);
      const { midY: midYA } = cardBorderPoints(rectA);
      const { midY: midYB } = cardBorderPoints(rectB);
      const bridgeY = (midYA + midYB) / 2;
      const exitA: Point = { x: rectA.right, y: bridgeY };
      const enterB: Point = { x: rectB.left, y: bridgeY };
      return { rectA, rectB, exitA, enterB, orbitA: cardOrbitToExit(rectA), orbitB: cardOrbitFromEntry(rectB), travel: bridgePath(exitA, enterB) };
    };

    /** Measure only after cards are at rest — transforms skew getBoundingClientRect */
    const applyBridgeLine = (collapsed: boolean) => {
      layoutSvg();
      const { exitA, enterB } = getGeometry();
      lineEl.setAttribute("x1", String(exitA.x));
      lineEl.setAttribute("y1", String(exitA.y));
      if (collapsed) {
        lineEl.setAttribute("x2", String(exitA.x));
        lineEl.setAttribute("y2", String(exitA.y));
      } else {
        lineEl.setAttribute("x2", String(enterB.x));
        lineEl.setAttribute("y2", String(enterB.y));
      }
      return { exitA, enterB };
    };

    const buildIntroSequence = () => {
      introPlayed?.kill();

      gsap.set(particleEl, { xPercent: -50, yPercent: -50, opacity: 0 });
      gsap.set([cardAEl, cardBEl], { opacity: 0, y: 28, scale: 0.97 });
      setActive(null);

      introPlayed = gsap.timeline();

      introPlayed.to([cardAEl, cardBEl], {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });

      introPlayed.add(() => {
        const { exitA, enterB } = applyBridgeLine(true);
        gsap.to(lineEl, {
          attr: { x2: enterB.x, y2: enterB.y },
          duration: 0.85,
          ease: "power2.inOut",
        });
      }, "+=0.12");

      introPlayed.add(() => startParticleLoop(), "+=0.9");
    };

    const buildParticleLoop = () => {
      loopTl?.kill();
      layoutSvg();
      const { orbitA, orbitB, travel } = getGeometry();

      loopTl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });

      loopTl.add(() => {
        gsap.set(particleEl, { x: orbitA[0].x, y: orbitA[0].y, opacity: 1 });
        setActive(cardAEl);
      });

      loopTl.add(tweenAlongPoints(particleEl, orbitA, 3, "power1.inOut"));
      loopTl.add(() => setActive(null));
      loopTl.add(tweenAlongPoints(particleEl, travel, 1.1, "power2.inOut"));
      loopTl.add(() => setActive(cardBEl));
      loopTl.add(tweenAlongPoints(particleEl, orbitB, 3.2, "power1.inOut"));
      loopTl.add(() => setActive(null));
      loopTl.to(particleEl, { opacity: 0, duration: 0.25 });
    };

    const startParticleLoop = () => {
      buildParticleLoop();
      loopTl?.play(0);
    };

    const play = () => {
      if (started) return;
      started = true;
      buildIntroSequence();
      introPlayed?.play(0);
    };

    const onImpactEntered = () => {
      requestAnimationFrame(() => play());
    };

    window.addEventListener("impact-band:entered", onImpactEntered, { once: true });

    const onResize = () => {
      applyBridgeLine(false);
      if (loopTl?.isActive()) {
        const p = loopTl.progress();
        buildParticleLoop();
        loopTl.progress(p);
      }
    };

    window.addEventListener("resize", onResize);
    removeResize = () => window.removeEventListener("resize", onResize);

    return () => {
      removeResize?.();
      window.removeEventListener("impact-band:entered", onImpactEntered);
      introPlayed?.kill();
      loopTl?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

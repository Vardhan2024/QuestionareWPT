import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { site } from "../config/site";
import { useTypewriter } from "../hooks/useTypewriter";

type Props = {
  onRevealStart: () => void;
  onComplete: () => void;
};

const SPLASH_LINES = [
  "Where manual work meets thoughtful design.",
  `Prepared for ${site.preparedFor}.`,
];

const HOLD_AFTER_TYPE_MS = 1000;
const IRIS_DURATION = 1.25;
const IRIS_MAX = 150;
/** Hero GSAP reveal starts once the iris hole reaches this fraction of full open */
const IRIS_HERO_REVEAL_AT = 0.93;

/** Green visible inside radius — grows from centre outward on enter */
function applyGrowMask(el: HTMLElement, radiusPercent: number) {
  const gradient = `radial-gradient(circle at 50% 50%, #000 0%, #000 ${radiusPercent}%, transparent ${radiusPercent}%)`;
  el.style.maskImage = gradient;
  el.style.webkitMaskImage = gradient;
}

/** Transparent hole grows from centre — reveals hero beneath on exit */
function applyRevealMask(el: HTMLElement, holeRadiusPercent: number) {
  const gradient = `radial-gradient(circle at 50% 50%, transparent 0%, transparent ${holeRadiusPercent}%, #000 ${holeRadiusPercent}%)`;
  el.style.maskImage = gradient;
  el.style.webkitMaskImage = gradient;
}

export function SplashScreen({ onRevealStart, onComplete }: Props) {
  const [phase, setPhase] = useState<"enter" | "typing" | "hold" | "exit">("enter");
  const [typingDone, setTypingDone] = useState(false);
  const splashRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const exitStartedRef = useRef(false);

  const handleTypingComplete = useCallback(() => setTypingDone(true), []);

  const { completed, activeText, done, isTyping } = useTypewriter({
    lines: SPLASH_LINES,
    charDelayMs: 44,
    linePauseMs: 380,
    onComplete: handleTypingComplete,
  });

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const circle = circleRef.current;
    if (!circle) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      applyGrowMask(circle, IRIS_MAX);
      setPhase("typing");
      return;
    }

    applyGrowMask(circle, 0);
    const proxy = { r: 0 };
    gsap.to(proxy, {
      r: IRIS_MAX,
      duration: 0.85,
      ease: "power3.out",
      onUpdate: () => applyGrowMask(circle, proxy.r),
      onComplete: () => setPhase("typing"),
    });
  }, []);

  useEffect(() => {
    if (!typingDone) return;
    setPhase("hold");
    const exitTimer = window.setTimeout(() => setPhase("exit"), HOLD_AFTER_TYPE_MS);
    return () => window.clearTimeout(exitTimer);
  }, [typingDone]);

  useEffect(() => {
    if (phase !== "exit" || exitStartedRef.current) return;
    exitStartedRef.current = true;

    const circle = circleRef.current;
    const content = contentRef.current;
    if (!circle) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      onRevealStart();
      applyRevealMask(circle, IRIS_MAX);
      if (content) gsap.set(content, { opacity: 0 });
      onComplete();
      return;
    }

    applyRevealMask(circle, 0);
    if (content) {
      gsap.set(content, { opacity: 1 });
      applyRevealMask(content, 0);
    }

    const heroRevealAt = IRIS_MAX * IRIS_HERO_REVEAL_AT;
    let heroRevealTriggered = false;
    const triggerHeroReveal = () => {
      if (heroRevealTriggered) return;
      heroRevealTriggered = true;
      onRevealStart();
    };

    const proxy = { r: 0 };
    gsap.to(proxy, {
      r: IRIS_MAX,
      duration: IRIS_DURATION,
      ease: "power2.inOut",
      onUpdate: () => {
        applyRevealMask(circle, proxy.r);
        if (content) applyRevealMask(content, proxy.r);
        if (proxy.r >= heroRevealAt) triggerHeroReveal();
        if (proxy.r >= IRIS_MAX) splashRef.current?.classList.add("splash--iris-open");
      },
      onComplete: () => {
        triggerHeroReveal();
        onComplete();
      },
    });

    if (content) {
      gsap.to(content, {
        opacity: 0,
        duration: IRIS_DURATION,
        ease: "power2.inOut",
      });
    }
  }, [phase, onRevealStart, onComplete]);

  const dismiss = () => {
    if (phase === "exit" || !done) return;
    setPhase("exit");
  };

  const showHint = done && phase !== "exit";

  return (
    <div
      ref={splashRef}
      className={`splash splash--${phase}`}
      role="dialog"
      aria-label="Welcome"
      onClick={showHint ? dismiss : undefined}
    >
      <div ref={circleRef} className="splash__circle" aria-hidden="true" />
      <div ref={contentRef} className="splash__content">
        <div className="splash__logo" aria-hidden="true">
          ◆
        </div>
        <div className="splash__typewriter" aria-live="polite">
          {completed.map((line, i) => (
            <p key={`${i}-${line}`} className="splash__line splash__line--done">
              {line}
            </p>
          ))}
          {(isTyping || activeText) && (
            <p className="splash__line splash__line--active">
              {activeText}
              <span className="splash__cursor" aria-hidden="true" />
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

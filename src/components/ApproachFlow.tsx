import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import type { CSSProperties } from "react";
import type { ForkWorkflow, Workflow } from "../types/workflow";

const TIMELINE_STEP = 0.26;
const TIMELINE_GAP = 0.2;
const TIMELINE_FLIP_DELAY = 0.48;

type Props = {
  approach: string;
  flow: Workflow;
  accent?: string;
  /** Flip card (team Q&A) vs always-visible narrative + chart (feature sections) */
  presentation?: "flip" | "inline";
  approachHeading?: string;
  flowHeading?: string;
  /** Inline layout: hide narrative column (chart only) */
  showNarrative?: boolean;
};

function TimelineStep({ label, isLast }: { label: string; isLast: boolean }) {
  return (
    <li className="workflow-timeline__item">
      <div className="workflow-timeline__rail" aria-hidden="true">
        <span className="workflow-timeline__dot">
          <span className="workflow-timeline__dot-fill" />
        </span>
        {!isLast && <span className="workflow-timeline__line" />}
      </div>
      <p className="workflow-timeline__label">{label}</p>
    </li>
  );
}

function LinearTimeline({
  steps,
  play = false,
  startDelay = TIMELINE_FLIP_DELAY,
}: {
  steps: string[];
  play?: boolean;
  startDelay?: number;
}) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = listRef.current;
    if (!root) return;

    const dots = root.querySelectorAll<HTMLElement>(".workflow-timeline__dot-fill");
    const lines = root.querySelectorAll<HTMLElement>(".workflow-timeline__line");
    const labels = root.querySelectorAll<HTMLElement>(".workflow-timeline__label");

    const setIdle = () => {
      gsap.set(dots, { scale: 0 });
      gsap.set(lines, { scaleY: 0, transformOrigin: "top center" });
      gsap.set(labels, { opacity: 0, x: 8 });
    };

    const setDone = () => {
      gsap.set(dots, { scale: 1 });
      gsap.set(lines, { scaleY: 1 });
      gsap.set(labels, { opacity: 1, x: 0 });
    };

    if (!play) {
      setIdle();
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone();
      return;
    }

    setIdle();

    const tl = gsap.timeline({ delay: startDelay });

    steps.forEach((_, i) => {
      const at = i * (TIMELINE_STEP + TIMELINE_GAP);
      const dot = dots[i];
      const line = lines[i];
      const label = labels[i];

      if (dot) {
        tl.to(dot, { scale: 1, duration: TIMELINE_STEP, ease: "back.out(2.2)" }, at);
      }
      if (label) {
        tl.to(
          label,
          { opacity: 1, x: 0, duration: TIMELINE_STEP, ease: "power2.out" },
          at + 0.06
        );
      }
      if (line) {
        tl.to(
          line,
          { scaleY: 1, duration: TIMELINE_STEP + 0.08, ease: "power2.inOut" },
          at + TIMELINE_STEP * 0.55
        );
      }
    });

    return () => {
      tl.kill();
    };
  }, [play, steps, startDelay]);

  return (
    <ol
      ref={listRef}
      className={`workflow-timeline${play ? " workflow-timeline--playing" : ""}`}
      aria-label="Solution flowchart"
    >
      {steps.map((label, i) => (
        <TimelineStep key={`${i}-${label}`} label={label} isLast={i === steps.length - 1} />
      ))}
    </ol>
  );
}

function segmentDelay(stepCount: number, after = 0) {
  return after + stepCount * (TIMELINE_STEP + TIMELINE_GAP) + 0.12;
}

function ForkTimeline({ flow, play = false }: { flow: ForkWorkflow; play?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  const headDelay = TIMELINE_FLIP_DELAY;
  const decisionDelay = segmentDelay(flow.head.length, TIMELINE_FLIP_DELAY);
  const pathStepCount = Math.max(...flow.paths.map((p) => p.steps.length), 0);
  const pathsDelay = decisionDelay + 0.35;
  const tailDelay = segmentDelay(pathStepCount, pathsDelay);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const extras = root.querySelectorAll<HTMLElement>(
      ".workflow-timeline__decision, .workflow-timeline__path-name, .workflow-timeline__merge"
    );

    const setIdle = () => gsap.set(extras, { opacity: 0, y: 8 });
    const setDone = () => gsap.set(extras, { opacity: 1, y: 0 });

    if (!play) {
      setIdle();
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone();
      return;
    }

    setIdle();

    const decision = root.querySelector<HTMLElement>(".workflow-timeline__decision");
    const pathNames = root.querySelectorAll<HTMLElement>(".workflow-timeline__path-name");
    const merge = root.querySelector<HTMLElement>(".workflow-timeline__merge");

    const tl = gsap.timeline();

    if (decision) {
      tl.to(decision, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, decisionDelay);
    }
    if (pathNames.length) {
      tl.to(
        pathNames,
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.08, ease: "power2.out" },
        pathsDelay
      );
    }
    if (merge) {
      tl.to(merge, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, tailDelay - 0.1);
    }

    return () => {
      tl.kill();
    };
  }, [play, decisionDelay, pathsDelay, tailDelay]);

  return (
    <div ref={rootRef} className="workflow-timeline-fork" aria-label="Solution flowchart with branch">
      {flow.head.length > 0 && (
        <LinearTimeline steps={flow.head} play={play} startDelay={headDelay} />
      )}

      <div className="workflow-timeline__decision">
        <span className="workflow-timeline__decision-icon" aria-hidden="true">
          ?
        </span>
        <p>{flow.decision}</p>
      </div>

      <div className="workflow-timeline__paths">
        {flow.paths.map((path) => (
          <div key={path.label} className="workflow-timeline__path">
            <p className="workflow-timeline__path-name">{path.label}</p>
            <LinearTimeline steps={path.steps} play={play} startDelay={pathsDelay} />
          </div>
        ))}
      </div>

      {flow.tail.length > 0 && (
        <>
          <p className="workflow-timeline__merge" aria-hidden="true">
            Then
          </p>
          <LinearTimeline steps={flow.tail} play={play} startDelay={tailDelay} />
        </>
      )}
    </div>
  );
}

/** Narrative + flowchart — flip card for team Q&A, or inline stack for feature sections */
export function ApproachFlow({
  approach,
  flow,
  accent,
  presentation = "flip",
  approachHeading = "My proposed approach",
  flowHeading = "Solution flow",
  showNarrative = true,
}: Props) {
  const [flipped, setFlipped] = useState(false);
  const [layoutTall, setLayoutTall] = useState(false);
  const innerRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const style = accent ? ({ "--flow-accent": accent } as CSSProperties) : undefined;
  const inline = presentation === "inline";

  useEffect(() => {
    setFlipped(false);
    setLayoutTall(false);
  }, [flow, approach]);

  if (inline) {
    return (
      <div
        className={`approach-block__section approach-block__section--proposed approach-inline${showNarrative ? "" : " approach-inline--chart-only"}`}
        style={style}
        id={panelId}
      >
        {showNarrative ? (
          <div className="approach-inline__copy">
            <h5>{approachHeading}</h5>
            <p className="approach-block__narrative">{approach}</p>
          </div>
        ) : null}
        <div className="approach-inline__chart">
          <h5>{flowHeading}</h5>
          {flow.type === "linear" ? (
            <LinearTimeline steps={flow.steps} play />
          ) : (
            <ForkTimeline flow={flow} play />
          )}
        </div>
      </div>
    );
  }

  const openChart = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setLayoutTall(true);
    if (reduced) {
      setFlipped(true);
      return;
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setFlipped(true));
    });
  };

  const closeChart = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setFlipped(false);
    if (reduced) setLayoutTall(false);
  };

  const handleFlipTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== innerRef.current || e.propertyName !== "transform") return;
    if (!flipped) setLayoutTall(false);
  };

  const flipClass = [
    "approach-block__section",
    "approach-block__section--proposed",
    "approach-flip",
    layoutTall ? "approach-flip--tall" : "",
    flipped ? "approach-flip--chart" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={flipClass} style={style} id={panelId}>
      <div
        ref={innerRef}
        className="approach-flip__inner"
        onTransitionEnd={handleFlipTransitionEnd}
      >
        <div className="approach-flip__face approach-flip__face--front">
          <h5>{approachHeading}</h5>
          <p className="approach-block__narrative">{approach}</p>
          <button
            type="button"
            className="approach-flip__btn approach-flip__btn--discover btn btn--outline"
            onClick={openChart}
            aria-expanded={flipped}
            aria-controls={panelId}
          >
            View flowchart
          </button>
        </div>

        <div className="approach-flip__face approach-flip__face--back">
          <h5>{flowHeading}</h5>
          {flow.type === "linear" ? (
            <LinearTimeline steps={flow.steps} play={flipped} />
          ) : (
            <ForkTimeline flow={flow} play={flipped} />
          )}
          <button
            type="button"
            className="approach-flip__btn btn btn--outline"
            onClick={closeChart}
            aria-expanded={flipped}
            aria-controls={panelId}
          >
            Back to approach
          </button>
        </div>
      </div>
    </div>
  );
}

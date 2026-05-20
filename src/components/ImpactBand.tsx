import { useRef } from "react";
import { proposalCoverageFlow } from "../data/directors";
import { useImpactParticleFlow } from "../hooks/useImpactParticleFlow";

export function ImpactBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardARef = useRef<HTMLElement>(null);
  const cardBRef = useRef<HTMLElement>(null);
  const bridgeSvgRef = useRef<SVGSVGElement>(null);
  const bridgeLineRef = useRef<SVGLineElement>(null);
  const particleRef = useRef<HTMLDivElement>(null);

  useImpactParticleFlow({
    section: sectionRef,
    stage: stageRef,
    cardA: cardARef,
    cardB: cardBRef,
    bridgeSvg: bridgeSvgRef,
    bridgeLine: bridgeLineRef,
    particle: particleRef,
  });

  const [first, second] = proposalCoverageFlow;

  return (
    <section id="overview" className="impact-band" ref={sectionRef}>
      <div className="impact-band__inner">
        <div className="impact-band__intro">
          <h2>What this proposal covers</h2>
          <p>
            Real questions from your team — mapped into workflows with clear,
            automated paths forward.
          </p>
        </div>

        <div ref={stageRef} className="impact-flow">
          <svg
            ref={bridgeSvgRef}
            className="impact-flow__bridge-svg"
            aria-hidden="true"
            preserveAspectRatio="none"
          >
            <line ref={bridgeLineRef} className="impact-flow__bridge-line" x1="0" y1="0" x2="0" y2="0" />
          </svg>

          <article ref={cardARef} className="impact-flow__card">
            <p className="impact-flow__value">{first.value}</p>
            <h3 className="impact-flow__label">{first.label}</h3>
            <p className="impact-flow__sub">{first.sub}</p>
          </article>

          <div className="impact-flow__bridge-spacer" aria-hidden="true" />

          <article ref={cardBRef} className="impact-flow__card">
            <p className="impact-flow__value">{second.value}</p>
            <h3 className="impact-flow__label">{second.label}</h3>
            <p className="impact-flow__sub">{second.sub}</p>
          </article>

          <div ref={particleRef} className="impact-flow__particle" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

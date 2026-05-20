import { site } from "../config/site";
import { InteractiveRobotSpline } from "./ui/interactive-3d-robot";
import { useMediaQuery } from "../hooks/useMediaQuery";

const DESKTOP_BREAKPOINT = "(min-width: 900px)";

export function Hero() {
  const isDesktop = useMediaQuery(DESKTOP_BREAKPOINT);

  return (
    <header className="hero">
      <div className={`hero__inner${isDesktop ? " hero__inner--with-robot" : ""}`}>
        <div className="hero__copy">
          <span className="hero__eyebrow" data-reveal>
            {site.heroEyebrow}
          </span>
          <h1 className="hero__title" data-reveal>
            Their questions. <em>My approach.</em>
          </h1>
          <p className="hero__lead" data-reveal>
            The team shared real problems from their day-to-day work. For each question,
            you can see what happens today and a clear, practical plan for how I would
            improve it.
          </p>
        </div>

        {isDesktop && (
          <div className="hero__visual" data-reveal aria-label="Interactive 3D illustration">
            <InteractiveRobotSpline className="hero__robot-spline" />
          </div>
        )}
      </div>
    </header>
  );
}

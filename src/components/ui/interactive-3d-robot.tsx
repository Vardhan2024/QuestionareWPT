import { Suspense, lazy, useCallback, useEffect, useRef } from "react";
import type { Application } from "@splinetool/runtime";

const Spline = lazy(() => import("@splinetool/react-spline"));

export const ROBOT_SCENE_URL =
  "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";

/** Solid backdrop behind the Spline scene (replaces transparent) */
export const ROBOT_SCENE_BG = "#000000";

type InteractiveRobotSplineProps = {
  scene?: string;
  className?: string;
};

function hideSplineBadge(root: HTMLElement) {
  root.querySelectorAll('a[href*="spline.design"]').forEach((el) => {
    const link = el as HTMLElement;
    link.style.display = "none";
    link.style.visibility = "hidden";
    link.setAttribute("aria-hidden", "true");
  });
}

export function InteractiveRobotSpline({
  scene = ROBOT_SCENE_URL,
  className = "",
}: InteractiveRobotSplineProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleLoad = useCallback((app: Application) => {
    app.setBackgroundColor(ROBOT_SCENE_BG);
    if (wrapRef.current) hideSplineBadge(wrapRef.current);
  }, []);

  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;

    hideSplineBadge(root);
    const observer = new MutationObserver(() => hideSplineBadge(root));
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="hero__robot-wrap">
      <Suspense
        fallback={
          <div className={`hero__robot-loader ${className}`.trim()} aria-hidden="true">
            <span className="hero__robot-loader-spinner" />
            <span className="hero__robot-loader-text">Loading 3D scene…</span>
          </div>
        }
      >
        <Spline scene={scene} className={className} onLoad={handleLoad} />
      </Suspense>
    </div>
  );
}

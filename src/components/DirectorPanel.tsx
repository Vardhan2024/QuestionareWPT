import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { DirectorProfile } from "../data/directors";
import { ApproachFlow } from "./ApproachFlow";
import { InsightCompanyLogo, isCompanyLogoId } from "./InsightCompanyLogo";
type Props = {
  director: DirectorProfile;
};

export function DirectorPanel({ director }: Props) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const contentRef = useRef<HTMLElement>(null);
  const prevIndexRef = useRef(0);

  const total = director.problems.length;
  const active = director.problems[questionIndex];
  const isFirst = questionIndex === 0;
  const isLast = questionIndex === total - 1;

  useEffect(() => {
    setQuestionIndex(0);
    prevIndexRef.current = 0;
  }, [director.id]);

  const selectQuestion = (index: number) => {
    setSlideDir(index > questionIndex ? 1 : -1);
    prevIndexRef.current = questionIndex;
    setQuestionIndex(index);
  };

  const goPrev = () => {
    if (isFirst) return;
    setSlideDir(-1);
    setQuestionIndex((i) => Math.max(0, i - 1));
  };

  const goNext = () => {
    if (isLast) return;
    setSlideDir(1);
    setQuestionIndex((i) => Math.min(total - 1, i + 1));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (director.comingSoon || total === 0) return;
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (!active || !contentRef.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const el = contentRef.current;
    const x = 32 * slideDir;

    gsap.fromTo(
      el,
      { opacity: 0, x },
      { opacity: 1, x: 0, duration: 0.42, ease: "power2.out" }
    );
  }, [active?.id, slideDir]);

  if (director.comingSoon || total === 0) {
    return (
      <article className="director-panel director-panel--placeholder">
        <header className="director-panel__header">
          <div
            className="director-panel__avatar"
            style={{ background: director.accent }}
            aria-hidden="true"
          >
            {director.initials}
          </div>
          <div className="director-panel__meta">
            <h3>{director.name}</h3>
          </div>
        </header>
        <div className="placeholder-card">
          <p className="placeholder-card__label">Coming soon</p>
          <p className="placeholder-card__text">
            This team member&apos;s questions and proposed approaches will be added here
            once their brief is finalized — same format as Becky, Milind, and Jayathu.
          </p>
        </div>
      </article>
    );
  }

  if (!active) return null;

  if (director.sectionKind === "insight") {
    const blocks = active.insightBlocks ?? [];

    return (
      <article className="director-panel director-panel--insight" key={director.id}>
        <header className="director-panel__header">
          <div
            className="director-panel__avatar"
            style={{ background: director.accent }}
            aria-hidden="true"
          >
            {director.initials}
          </div>
          <div className="director-panel__meta">
            <h3>{director.name}</h3>
          </div>
        </header>

        <p className="director-panel__progress" aria-live="polite">
          Question <strong>1</strong> of <strong>1</strong> for {director.name}
        </p>

        <section className="insight-view" aria-labelledby={`insight-title-${active.id}`}>
          <h4 id={`insight-title-${active.id}`} className="problem-card__title">
            {active.title}
          </h4>

          <blockquote className="question-block question-block--compact">
            <p className="question-block__label">What they asked</p>
            <p className="question-block__text">{active.problem}</p>
          </blockquote>

          <div className="insight-grid" role="list">
            {blocks.map((block) => {
              const logoId =
                block.logo && isCompanyLogoId(block.logo) ? block.logo : null;

              return (
                <article
                  key={block.id}
                  className={`insight-card insight-card--${block.id}${block.id === "thesis" ? " insight-card--lead" : ""}${block.id === "summary" ? " insight-card--summary" : ""}${logoId ? " insight-card--company" : ""}`}
                  role="listitem"
                >
                  <div className="insight-card__head">
                    <span className="insight-card__badge">{block.label}</span>
                    {logoId ? (
                      <InsightCompanyLogo
                        id={logoId}
                        className="insight-card__logo"
                      />
                    ) : null}
                  </div>
                  <p className="insight-card__text">{block.text}</p>
                </article>
              );
            })}
          </div>
        </section>
      </article>
    );
  }

  if (director.sectionKind === "feature") {
    return (
      <article className="director-panel director-panel--feature" key={director.id}>
        <header className="director-panel__header">
          <div
            className="director-panel__avatar director-panel__avatar--feature"
            style={{ background: director.accent }}
            aria-hidden="true"
          >
            {director.initials}
          </div>
          <div className="director-panel__meta">
            <h3>{director.name}</h3>
          </div>
        </header>

        <section className="feature-view" aria-labelledby={`feature-title-${active.id}`}>
          <h4 id={`feature-title-${active.id}`} className="problem-card__title">
            {active.title}
          </h4>

          <blockquote className="question-block question-block--feature">
            <p className="question-block__label">The challenge</p>
            <p className="question-block__text">{active.problem}</p>
          </blockquote>

          {active.flow ? (
            <ApproachFlow
              key={active.id}
              approach={active.approach}
              flow={active.flow}
              accent={director.accent}
              presentation="inline"
              approachHeading="How to implement"
              flowHeading="Architecture flow"
            />
          ) : (
            <div className="approach-block__section approach-block__section--proposed">
              <h5>How to implement</h5>
              <p className="approach-block__narrative">{active.approach}</p>
            </div>
          )}
        </section>
      </article>
    );
  }

  return (
    <article className="director-panel" key={director.id}>
      <header className="director-panel__header">
        <div
          className="director-panel__avatar"
          style={{ background: director.accent }}
          aria-hidden="true"
        >
          {director.initials}
        </div>
        <div className="director-panel__meta">
          <h3>{director.name}</h3>
        </div>
      </header>

      <p className="director-panel__progress" aria-live="polite">
        Question <strong>{questionIndex + 1}</strong> of <strong>{total}</strong> for{" "}
        {director.name}
      </p>

      <nav className="question-tabs" aria-label={`${director.name} questions`}>
        {director.problems.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`question-tab ${index === questionIndex ? "question-tab--active" : ""}`}
            onClick={() => selectQuestion(index)}
            aria-pressed={index === questionIndex}
            title={item.title}
          >
            <span className="question-tab__num">Q{index + 1}</span>
            <span className="question-tab__label">{item.title}</span>
          </button>
        ))}
      </nav>

      <section
        ref={contentRef}
        key={active.id}
        className="problem-view"
        aria-labelledby={`problem-title-${active.id}`}
      >
        <h4 id={`problem-title-${active.id}`} className="problem-card__title">
          {active.title}
        </h4>

        <blockquote className="question-block question-block--compact">
          <p className="question-block__label">What they asked</p>
          <p className="question-block__text">{active.problem}</p>
        </blockquote>

        <div className="approach-block">
          <div className="approach-block__section">
            <h5>How it works today</h5>
            <p>{active.currentWorking}</p>
          </div>
          {active.flow ? (
            <ApproachFlow
              key={active.id}
              approach={active.approach}
              flow={active.flow}
              accent={director.accent}
            />
          ) : (
            <div className="approach-block__section approach-block__section--proposed">
              <h5>My proposed approach</h5>
              <p>{active.approach}</p>
            </div>
          )}
        </div>
      </section>

      <div className="question-nav">
        <button
          type="button"
          className="btn btn--outline question-nav__btn"
          onClick={goPrev}
          disabled={isFirst}
          aria-label="Previous question"
        >
          ← Previous
        </button>
        <span className="question-nav__dots" aria-hidden="true">
          {director.problems.map((_, i) => (
            <span
              key={i}
              className={`question-nav__dot ${i === questionIndex ? "question-nav__dot--active" : ""}`}
            />
          ))}
        </span>
        <button
          type="button"
          className="btn btn--primary question-nav__btn"
          onClick={goNext}
          disabled={isLast}
          aria-label="Next question"
        >
          Next →
        </button>
      </div>
    </article>
  );
}

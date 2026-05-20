import { useState } from "react";
import { directors } from "../data/directors";
import { DirectorPanel } from "./DirectorPanel";

export function DirectorsSection() {
  const [activeId, setActiveId] = useState(directors[0].id);
  const active = directors.find((d) => d.id === activeId) ?? directors[0];

  return (
    <section id="directors" className="directors">
      <header className="directors__header">
        <h2>Twenty-two workflows, six perspectives, and one chatbot plan.</h2>
        <p>
          Select a name below. Team tabs show one question at a time with a proposed
          approach and flowchart. Mitch&apos;s tab is a research-style answer on how top
          companies use AI. The last tab is the Phase 2 chatbot implementation.
        </p>
      </header>

      <div className="directors__layout">
        <nav className="director-tabs" aria-label="Team member responses">
          {directors.map((d) => (
            <button
              key={d.id}
              type="button"
              className={`director-tab ${d.id === activeId ? "director-tab--active" : ""} ${d.comingSoon ? "director-tab--soon" : ""} ${d.sectionKind === "feature" ? "director-tab--feature" : ""} ${d.sectionKind === "insight" ? "director-tab--insight" : ""}`}
              onClick={() => setActiveId(d.id)}
              aria-pressed={d.id === activeId}
            >
              <span
                className="director-tab__avatar"
                style={{ background: d.accent }}
                aria-hidden="true"
              >
                {d.initials}
              </span>
              <span className="director-tab__info">
                <span className="director-tab__name">
                  {d.name}
                  {d.comingSoon && (
                    <span className="director-tab__badge">Soon</span>
                  )}
                  {d.sectionKind === "insight" && (
                    <span className="director-tab__badge director-tab__badge--insight">
                      Insight
                    </span>
                  )}
                  {d.sectionKind === "feature" && (
                    <span className="director-tab__badge director-tab__badge--feature">
                      Feature
                    </span>
                  )}
                </span>
              </span>
            </button>
          ))}
        </nav>

        <DirectorPanel director={active} />
      </div>
    </section>
  );
}

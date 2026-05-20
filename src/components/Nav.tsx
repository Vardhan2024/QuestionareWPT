import { useCallback, useEffect, useId, useState } from "react";
import { site } from "../config/site";
import { useScrollSpy, type SectionId } from "../hooks/useScrollSpy";

const LINKS: { href: string; label: string; section: SectionId }[] = [
  { href: "#", label: "Home", section: "top" },
  { href: "#overview", label: "Overview", section: "overview" },
  { href: "#directors", label: "Responses", section: "directors" },
  { href: "#approach", label: "Approach", section: "approach" },
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const activeSection = useScrollSpy();

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, closeMenu]);

  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="nav__inner">
        <a href="#" className="nav__brand" onClick={closeMenu}>
          <span className="nav__brand-icon" aria-hidden="true">
            ◆
          </span>
          <span className="nav__brand-text">
            <span className="nav__brand-title">{site.tagline}</span>
          </span>
        </a>

        <ul className="nav__links">
          {LINKS.map((link) => (
            <li key={link.section}>
              <a
                href={link.href}
                className={activeSection === link.section ? "nav__link--active" : ""}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`nav__menu-btn${menuOpen ? " nav__menu-btn--open" : ""}`}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="nav__menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <a href="#directors" className="nav__cta">
          View proposals
        </a>
      </div>

      {menuOpen ? (
        <>
          <button
            type="button"
            className="nav__backdrop"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={closeMenu}
          />
          <div
            id={menuId}
            className="nav__mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site sections"
          >
            <ul className="nav__mobile-links">
              {LINKS.map((link) => (
                <li key={link.section}>
                  <a
                    href={link.href}
                    className={
                      activeSection === link.section ? "nav__mobile-link--active" : ""
                    }
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : null}
    </nav>
  );
}

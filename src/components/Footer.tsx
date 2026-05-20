import { site } from "../config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <span className="footer__brand">
          {site.authorName}{site.authorInitials}
        </span>
        <span>
          Crafted for {site.preparedFor} · {year}
        </span>
      </div>
    </footer>
  );
}

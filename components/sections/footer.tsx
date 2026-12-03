import { ArrowUp, ArrowUpRight, Orbit } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <div className="footer-brand-group">
          <a
            href="#top"
            className="brand-lockup footer-brand"
            aria-label="Digital products, back to top"
          >
            <span className="brand-mark footer-mark">
              <Orbit size={19} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="brand-wordmark">
              <strong>Digital products</strong>
              <small>DESIGN · BUILD · REFINE</small>
            </span>
          </a>
          <p className="footer-signature">Made with intention by {site.name}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href={`mailto:${site.email}`}>
            Email <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </nav>

        <div className="footer-actions">
          <a href="#contact" className="footer-cta">
            Have a project in mind?
            <span>
              Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </a>
          <a href="#top" className="footer-top-button" aria-label="Back to top">
            <ArrowUp size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="site-shell footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Thoughtful digital experiences, built with care.</span>
      </div>
    </footer>
  );
}

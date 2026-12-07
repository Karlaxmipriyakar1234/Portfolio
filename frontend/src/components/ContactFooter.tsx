import { ArrowUpRight } from "lucide-react";
import type { BrandConfig, SocialItem } from "../types/portfolio";

interface ContactFooterProps {
  brand: BrandConfig;
  socials: SocialItem[];
  totalViews: number | null;
  onOpenContact: () => void;
  onScrollTop: () => void;
}

export function ContactFooter({
  brand,
  socials,
  totalViews,
  onOpenContact,
  onScrollTop
}: ContactFooterProps) {
  return (
    <footer
      id="contact"
      className="section-dark contact-footer"
      data-surface="dark"
    >
      <div className="footer-top-meta">
        <span className="mono-tag">CHAPTER 05 / INITIATE</span>
        <span className="mono-tag">
          <span className="live-dot" aria-hidden="true" /> {brand.availability}
        </span>
      </div>

      <div className="footer-kinetic-wrap">
        <button
          type="button"
          className="footer-giant-heading"
          onClick={onOpenContact}
          aria-label="Open contact inquiry form"
        >
          LET&apos;S TALK
        </button>
        <p className="footer-subline">
          Have a flagship site, WebGL experiment, or full-stack product in mind? Let&apos;s build
          something unmistakable.
        </p>
      </div>

      <div className="footer-pills-row">
        {socials.slice(0, 4).map((social) => (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            className="pill-btn pill-btn-dark-surface"
          >
            <span>{social.label}</span>
            <ArrowUpRight size={14} />
          </a>
        ))}

        <button
          type="button"
          className="pill-btn pill-btn-bright-white"
          onClick={onOpenContact}
        >
          <span>CONTACT ME</span>
          <ArrowUpRight size={15} />
        </button>
      </div>

      <div className="footer-legal-bar">
        <div className="footer-legal-left">
          <span className="mono-tag">{brand.headerMark}</span>
          <span className="mono-muted">
            © {brand.year} {brand.ownerName.toUpperCase()} — ALL RIGHTS RESERVED
          </span>
        </div>

        <div className="footer-legal-right">
          {totalViews !== null && (
            <span className="mono-muted">PORTFOLIO VISITS: {totalViews}</span>
          )}
          <a href={`mailto:${brand.email}`} className="mono-tag footer-email-link">
            {brand.email.toUpperCase()}
          </a>
          <button type="button" className="mono-tag footer-top-btn" onClick={onScrollTop}>
            BACK TO TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

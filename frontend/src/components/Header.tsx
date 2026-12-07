import { useState } from "react";
import { ArrowUpRight, Github, Instagram, Linkedin, Mail, Menu, Phone, X } from "lucide-react";
import type { SocialItem } from "../types/portfolio";

interface HeaderProps {
  mark: string;
  isDarkSurface: boolean;
  socials: SocialItem[];
  onNavigate: (sectionId: string) => void;
  onOpenContact: () => void;
  onOpenServices: () => void;
}

const NAV_LINKS = [
  { id: "about", label: "ABOUT" },
  { id: "timeline", label: "EXPERIENCE" },
  { id: "landing-pages", label: "PLATFORMS" },
  { id: "works", label: "WORKS" }
];

function renderSocialIcon(id: string) {
  switch (id) {
    case "instagram":
      return <Instagram size={15} />;
    case "linkedin":
      return <Linkedin size={15} />;
    case "github":
      return <Github size={15} />;
    case "email":
      return <Mail size={15} />;
    case "phone":
      return <Phone size={15} />;
    default:
      return <ArrowUpRight size={15} />;
  }
}

export function Header({
  mark,
  isDarkSurface,
  socials,
  onNavigate,
  onOpenContact,
  onOpenServices
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className={`site-header ${isDarkSurface ? "is-dark" : "is-light"}`}>
      <div className="header-inner">
        <button
          type="button"
          className="brand-mark-btn"
          onClick={() => handleNavClick("hero")}
          aria-label="Scroll to top"
        >
          <span>{mark}</span>
        </button>

        <nav className="header-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              className="header-nav-link"
              onClick={() => handleNavClick(link.id)}
            >
              {link.label}
            </button>
          ))}
          <button type="button" className="header-nav-link" onClick={onOpenServices}>
            SERVICES
          </button>
        </nav>

        <div className="header-utilities">
          <div className="header-social-icons">
            {socials.slice(0, 3).map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noreferrer"
                className="header-icon-link"
                aria-label={soc.label}
                title={`${soc.label} (${soc.handle})`}
              >
                {renderSocialIcon(soc.id)}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="header-cta-pill"
            onClick={onOpenContact}
          >
            <span>LET&apos;S TALK</span>
            <ArrowUpRight size={14} />
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-nav-drawer">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              className="mobile-nav-item"
              onClick={() => handleNavClick(link.id)}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            className="mobile-nav-item"
            onClick={() => {
              setMobileOpen(false);
              onOpenServices();
            }}
          >
            SERVICES
          </button>
          <button
            type="button"
            className="mobile-nav-item"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact();
            }}
          >
            CONTACT ME
          </button>
        </div>
      )}
    </header>
  );
}

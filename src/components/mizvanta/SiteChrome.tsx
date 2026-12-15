import {
  Facebook,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Menu,
  MessageCircle,
  Twitter,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { projectInquiryHref } from "@/lib/project-inquiry";

type SocialLink = { label: string; href: string; icon: LucideIcon };

export const founderSocials: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdul-moiz-5108b3391/", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/abdul-moiz1687", icon: Github },
  { label: "Portfolio", href: "https://abdulmoizdev.vercel.app/", icon: Globe },
  { label: "WhatsApp", href: "https://wa.me/923170315120", icon: MessageCircle },
];

const companySocials: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/mizvanta-tech/", icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/mizvanta_tech/", icon: Instagram },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596916565410",
    icon: Facebook,
  },
  { label: "Twitter", href: "https://x.com/mizvanta_tech", icon: Twitter },
];

export function ExternalLinkList({ links }: { links: readonly SocialLink[] }) {
  return (
    <ul className="social-list">
      {links.map(({ label, href, icon: Icon }) => (
        <li key={href}>
          <a className="social-badge" href={href} target="_blank" rel="noreferrer noopener">
            <Icon size={16} aria-hidden="true" />
            <span>{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader({ isHome }: { isHome: boolean }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const sectionHref = (section: string) => `${isHome ? "" : "/"}#${section}`;

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMobileMenuOpen]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand-lockup" href="/" aria-label="Mizvanta Tech home">
          <img
            src="/brand/logo.png"
            alt=""
            className="brand-lockup__logo"
            width="44"
            height="44"
          />
          <span className="brand-lockup__text">
            <strong>MIZVANTA TECH</strong>
            <span>Digital Studio</span>
          </span>
        </a>

        <nav
          className={`site-nav${isMobileMenuOpen ? " site-nav--open" : ""}`}
          id="mobile-navigation"
          aria-label="Main navigation"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <a href={sectionHref("work")}>Work</a>
          <a href="/services">Services</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a
            className="button button--small button--copper site-nav__project-cta"
            href={projectInquiryHref}
          >
            Start a project <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <a
          className="button button--small button--copper site-header__cta"
          href={projectInquiryHref}
        >
          Start a project <span aria-hidden="true">↗</span>
        </a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
        >
          {isMobileMenuOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}

export function SiteFooter({ isHome }: { isHome: boolean }) {
  const sectionHref = (section: string) => `${isHome ? "" : "/"}#${section}`;

  return (
    <footer className="site-footer">
      <div className="section-frame site-footer__top">
        <div className="site-footer__brand">
          <a className="brand-lockup" href="/" aria-label="Mizvanta Tech home">
            <img
              src="/brand/logo.png"
              alt=""
              className="brand-lockup__logo"
              width="48"
              height="48"
            />
            <span className="brand-lockup__text">
              <strong>MIZVANTA TECH</strong>
              <span>Digital Studio</span>
            </span>
          </a>
          <div>
            <p>Digital experiences, built with purpose.</p>
            <p>Karachi, Pakistan</p>
          </div>
        </div>

        <div className="site-footer__links">
          <div>
            <p className="eyebrow">Explore</p>
            <a href={sectionHref("work")}>Selected work</a>
            <a href="/services">Services</a>
            <a href="/about#founder">About Abdul</a>
            <a href="/contact">Contact</a>
            <a href={sectionHref("faq")}>FAQ</a>
          </div>
          <div>
            <p className="eyebrow">Find us online</p>
            <ExternalLinkList links={[...founderSocials, ...companySocials]} />
          </div>
        </div>
      </div>
      <div className="section-frame site-footer__bottom">
        <span>© Mizvanta Tech</span>
        <a href="mailto:mizvantatech@gmail.com">mizvantatech@gmail.com</a>
        <a href="tel:+923170315120">+92 317 0315120</a>
        <a href="#main-content">Back to top ↑</a>
      </div>
    </footer>
  );
}

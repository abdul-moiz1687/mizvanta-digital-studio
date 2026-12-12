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
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import mizvantaLogo from "@/assets/mizvanta-tech-logo.png.asset.json";
import { projectInquiryHref } from "@/lib/project-inquiry";
import StudioScrollSection from "./StudioScrollSection";

const services = [
  {
    number: "01",
    title: "Website Design & Development",
    text: "Thoughtful, fast websites shaped around your brand, your content, and the people you want to reach.",
  },
  {
    number: "02",
    title: "E-commerce Development",
    text: "Clear online storefronts that make it easier for people to discover products and shop with confidence.",
  },
  {
    number: "03",
    title: "Custom Web Applications",
    text: "Purpose-built web tools and digital products designed for the way your team and customers work.",
  },
  {
    number: "04",
    title: "WordPress Development",
    text: "Flexible WordPress websites with considered design and an editing experience that stays approachable.",
  },
  {
    number: "05",
    title: "SEO & Search Visibility",
    text: "A strong technical and content foundation to help the right people find your digital presence.",
  },
];

const projects = [
  {
    name: "Firebite",
    image: "/projects/firebite.png",
    type: "Full-Stack Restaurant Ordering",
    stack: ["Next.js 14", "Tailwind CSS", "Upstash Redis", "Gemini AI"],
  },
  {
    name: "Shop.Co",
    image: "/projects/shop-co.png",
    type: "Full-Stack E-Commerce Platform",
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
  },
  {
    name: "Applio",
    image: "/projects/applio.png",
    type: "Appliance Lifecycle & QR SaaS",
    stack: ["Next.js", "TypeScript", "Cloudinary", "Tailwind"],
  },
  {
    name: "TimeNest",
    image: "/projects/timenest.png",
    type: "3D Interactive Clock Store",
    stack: ["React", "Three.js", "Tailwind CSS"],
  },
  {
    name: "VOIDØ",
    image: "/projects/voido.png",
    type: "Luxury Streetwear Experience",
    stack: ["React", "Tailwind CSS", "Firebase"],
  },
];

const processSteps = [
  { number: "01", name: "Discover", text: "We get clear on your goals, audience, and the problem to solve." },
  { number: "02", name: "Design", text: "We shape the structure and visual direction before development begins." },
  { number: "03", name: "Develop", text: "We turn the agreed direction into a polished, working digital experience." },
  { number: "04", name: "Launch", text: "We prepare your work for launch and make the next steps clear." },
];

type SocialLink = { label: string; href: string; icon: LucideIcon };

const founderSocials: SocialLink[] = [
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

function ExternalLinkList({ links }: { links: readonly SocialLink[] }) {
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

export function MizvantaHomePage() {
  const mainRef = useRef<HTMLElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(main);

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      main.querySelectorAll<HTMLElement>("[data-home-reveal]").forEach((section) => {
        const items = gsap.utils.toArray<HTMLElement>("[data-home-reveal-item]", section);
        const targets = items.length ? items : [section];

        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.68,
            stagger: items.length > 1 ? 0.09 : 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 86%",
              once: true,
            },
          },
        );
      });
    });

    return () => motion.revert();
  }, []);

  return (
    <div className="mizvanta-site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand-lockup" href="/" aria-label="Mizvanta Tech home">
            <img
              src={mizvantaLogo.url}
              alt="Mizvanta Tech logo"
              width="56"
              height="56"
              fetchPriority="high"
              decoding="async"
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
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#founder">About</a>
            <a href="#contact">Contact</a>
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

      <main id="main-content" ref={mainRef}>
        <StudioScrollSection />

        <section
          className="brand-statement"
          id="brand-statement"
          aria-labelledby="brand-heading"
          data-home-reveal
        >
          <div className="section-frame brand-statement__inner">
            <div className="brand-statement__lead" data-home-reveal-item>
              <p className="eyebrow">A creative technology studio · Pakistan &amp; worldwide</p>
              <h2 id="brand-heading">Digital experiences, built with purpose.</h2>
            </div>
            <div className="brand-statement__aside" data-home-reveal-item>
              <p>
                Mizvanta Tech builds purposeful digital solutions for brands in Pakistan and markets
                worldwide, bringing engineering and design together to solve real needs.
              </p>
              <a className="text-link" href="#services">
                Explore what we do <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        <section
          className="work-section section-frame"
          id="work"
          aria-labelledby="work-heading"
          data-home-reveal
        >
          <div className="section-heading">
            <div data-home-reveal-item>
              <p className="eyebrow">Selected work</p>
              <h2 id="work-heading">Ideas, explored with intent.</h2>
            </div>
            <p className="section-heading__note" data-home-reveal-item>
              Selected projects—not client case studies.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name} data-home-reveal-item>
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-auto rounded-lg object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="project-card__copy">
                  <div>
                    <p className="eyebrow">{project.type}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <ul className="project-card__stack" aria-label={`${project.name} technologies`}>
                    {project.stack.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="services-section"
          id="services"
          aria-labelledby="services-heading"
          data-home-reveal
        >
          <div className="section-frame">
            <div className="section-heading section-heading--services" data-home-reveal-item>
              <div>
                <p className="eyebrow">What we build</p>
                <h2 id="services-heading">Digital foundations for what comes next.</h2>
              </div>
              <p className="section-heading__note">
                Website design and development, e-commerce, and digital services for businesses in
                Karachi and beyond.
              </p>
            </div>

            <div className="service-list">
              {services.map((service) => (
                <article className="service-row" key={service.number} data-home-reveal-item>
                  <span className="service-row__number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span className="service-row__arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="process-section section-frame"
          id="approach"
          aria-labelledby="process-heading"
          data-home-reveal
        >
          <div className="section-heading">
            <div data-home-reveal-item>
              <p className="eyebrow">A clear way forward</p>
              <h2 id="process-heading">From first conversation to launch.</h2>
            </div>
            <p className="section-heading__note" data-home-reveal-item>
              A considered process keeps the work focused and the next step visible.
            </p>
          </div>

          <ol className="process-grid">
            {processSteps.map((step) => (
              <li className="process-step" key={step.number} data-home-reveal-item>
                <span className="process-step__number">{step.number}</span>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="founder-section"
          id="founder"
          aria-labelledby="founder-heading"
          data-home-reveal
        >
          <div className="section-frame founder-section__inner">
            <div className="founder-photo-wrap" data-home-reveal-item>
              <img
                src="/founder/abdul-moiz.png"
                alt="Abdul Moiz - Founder & CEO"
                className="w-full h-full object-cover rounded-2xl"
                loading="lazy"
                decoding="async"
              />
              <p className="founder-photo-caption">Abdul Moiz · Karachi, Pakistan</p>
            </div>

            <div className="founder-copy" data-home-reveal-item>
              <p className="eyebrow">The person behind the studio</p>
              <h2 id="founder-heading">A learning journey, made into something of my own.</h2>
              <p className="founder-copy__intro">
                I’m Abdul Moiz, Founder &amp; CEO of Mizvanta Tech, based in Karachi, Pakistan.
              </p>
              <p>
                My journey began with learning web development. The more I learned, the more I wanted
                to bring thoughtful design and technology together to solve real needs. Mizvanta Tech
                is the studio I established to turn that direction into purposeful digital work.
              </p>
              <a className="text-link" href="https://abdulmoizdev.vercel.app/" target="_blank" rel="noreferrer noopener">
                Visit my personal portfolio <span aria-hidden="true">↗</span>
              </a>
              <div className="founder-socials">
                <p className="eyebrow">Connect with Abdul</p>
                <ExternalLinkList links={founderSocials} />
              </div>
            </div>
          </div>
        </section>

        <section
          className="faq-section section-frame"
          id="faq"
          aria-labelledby="faq-heading"
          data-home-reveal
        >
          <div className="faq-section__intro" data-home-reveal-item>
            <p className="eyebrow">A few useful answers</p>
            <h2 id="faq-heading">Good to know.</h2>
            <p>Have a different question? Tell us what you’re thinking about.</p>
            <a className="text-link" href={projectInquiryHref}>
              Ask about a project <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="faq-list">
            <details data-home-reveal-item>
              <summary>What does Mizvanta Tech create?</summary>
              <p>
                We work across website design and development, e-commerce, custom web applications,
                WordPress, and SEO foundations.
              </p>
            </details>
            <details data-home-reveal-item>
              <summary>How do I start a project conversation?</summary>
              <p>
                Use a Start a Project link to open your email app with a short message template, or
                message us directly on WhatsApp.
              </p>
            </details>
            <details data-home-reveal-item>
              <summary>Where is Mizvanta Tech based?</summary>
              <p>Mizvanta Tech is based in Karachi, Pakistan.</p>
            </details>
            <details data-home-reveal-item>
              <summary>Are the projects shown here client work?</summary>
              <p>
                Firebite, Shop.Co, Applio, TimeNest, and VOIDØ are projects from our portfolio, not
                client case studies.
              </p>
            </details>
          </div>
        </section>

        <section
          className="contact-section"
          id="contact"
          aria-labelledby="contact-heading"
          data-home-reveal
        >
          <div className="section-frame contact-section__inner">
            <div data-home-reveal-item>
              <p className="eyebrow">Have an idea?</p>
              <h2 id="contact-heading">Let’s make it meaningful.</h2>
              <p>Share what you’re building. We’ll take it from there, one clear step at a time.</p>
            </div>
            <div className="contact-actions" data-home-reveal-item>
              <a className="button button--ivory" href={projectInquiryHref}>
                Start a project <span aria-hidden="true">↗</span>
              </a>
              <a className="button button--outline-light" href="https://wa.me/923170315120" target="_blank" rel="noreferrer noopener">
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a className="contact-phone" href="tel:+923170315120">+92 317 0315120</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-frame site-footer__top">
          <div className="site-footer__brand">
            <img
              src={mizvantaLogo.url}
              alt="Mizvanta Tech logo"
              width="76"
              height="76"
              loading="lazy"
              decoding="async"
            />
            <div>
              <strong>MIZVANTA TECH</strong>
              <p>Digital experiences, built with purpose.</p>
              <p>Karachi, Pakistan</p>
            </div>
          </div>

          <div className="site-footer__links">
            <div>
              <p className="eyebrow">Explore</p>
              <a href="#work">Selected work</a>
              <a href="#services">Services</a>
              <a href="#founder">About Abdul</a>
              <a href="#faq">FAQ</a>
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
    </div>
  );
}
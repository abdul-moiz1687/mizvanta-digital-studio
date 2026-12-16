import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectInquiryHref } from "@/lib/project-inquiry";
import { workProjects as projects } from "@/lib/work-projects";
import { SiteFooter, SiteHeader } from "./SiteChrome";
import "./WorkPage.css";

const heroStats = [
  { label: "Live products", value: "05" },
  { label: "Disciplines", value: "Design × Code" },
  { label: "Studio", value: "Karachi, PK" },
];

const capabilities = [
  "Web Design",
  "E-commerce",
  "Full-stack Development",
  "UI / UX",
  "Motion",
  "Web Applications",
  "SEO",
  "WordPress",
];

const heroChips = [
  { index: "01", label: "Strategy", position: "a" },
  { index: "02", label: "Design", position: "b" },
  { index: "03", label: "Build", position: "c" },
  { index: "04", label: "Launch", position: "d" },
];

export function MizvantaWorkPage() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(main);

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = main.querySelector<HTMLElement>(".work-hero");

      if (hero) {
        const headingLines = gsap.utils.toArray<HTMLElement>("[data-hero-line] > span", hero);
        const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero-item]", hero);
        const stage = hero.querySelector<HTMLElement>("[data-hero-stage]");
        const chips = gsap.utils.toArray<HTMLElement>("[data-hero-chip]", hero);
        const intro = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.08 });

        if (headingLines.length) {
          intro.fromTo(
            headingLines,
            { yPercent: 112, rotate: 2.5 },
            { yPercent: 0, rotate: 0, duration: 1.05, stagger: 0.11 },
            0,
          );
        }

        if (heroItems.length) {
          intro.fromTo(
            heroItems,
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.72, stagger: 0.08 },
            0.24,
          );
        }

        if (stage) {
          intro.fromTo(
            stage,
            { autoAlpha: 0, scale: 0.9, x: 28 },
            { autoAlpha: 1, scale: 1, x: 0, duration: 1.2 },
            0.16,
          );
        }

        if (chips.length) {
          intro.fromTo(
            chips,
            { autoAlpha: 0, scale: 0.78, y: 12 },
            {
              autoAlpha: 1,
              scale: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.07,
              ease: "back.out(1.6)",
            },
            0.66,
          );
        }
      }

      main.querySelectorAll<HTMLElement>("[data-work-reveal]").forEach((section) => {
        const items = gsap.utils.toArray<HTMLElement>("[data-work-reveal-item]", section);
        const targets = items.length ? items : [section];

        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: 26 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            stagger: items.length > 1 ? 0.09 : 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          },
        );
      });
    });

    return () => motion.revert();
  }, []);

  const handleGridPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;

    const target = event.target as Element | null;
    const card = target?.closest<HTMLElement>(".work-project");
    if (!card || !event.currentTarget.contains(card)) return;

    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <div className="mizvanta-site work-page">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <SiteHeader isHome={false} />

      <main id="main-content" ref={mainRef}>
        <section className="work-hero" aria-labelledby="work-heading">
          <div className="work-hero__ambient" aria-hidden="true">
            <span className="work-hero__glow work-hero__glow--copper" />
            <span className="work-hero__glow work-hero__glow--sage" />
            <span className="work-hero__grid" />
          </div>

          <div className="section-frame work-hero__inner">
            <div className="work-hero__copy">
              <p className="eyebrow work-hero__eyebrow" data-hero-item>
                <span className="work-hero__pulse" aria-hidden="true" />
                Selected work · Five live products
              </p>

              <h1 id="work-heading">
                <span className="work-hero__line" data-hero-line>
                  <span>Digital work,</span>
                </span>
                <span className="work-hero__line" data-hero-line>
                  <span>
                    built to be <em>felt.</em>
                  </span>
                </span>
              </h1>

              <p className="work-hero__intro" data-hero-item>
                A tight collection of live products, designed and engineered in-house. Real
                interfaces, real transactions, real craft — open any card to explore the build.
              </p>

              <div className="work-hero__actions" data-hero-item>
                <a className="button button--copper" href="#work-collection">
                  Explore the work <span aria-hidden="true">↓</span>
                </a>
                <a className="work-hero__text-link" href={projectInquiryHref}>
                  Start a project <span aria-hidden="true">↗</span>
                </a>
              </div>

              <dl className="work-hero__stats" data-hero-item>
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="work-hero__stage" data-hero-stage aria-hidden="true">
              <span className="work-hero__stage-glow" />

              <div className="work-orbit">
                <span className="work-orbit__ring work-orbit__ring--outer" />
                <span className="work-orbit__ring work-orbit__ring--middle" />
                <span className="work-orbit__ring work-orbit__ring--inner" />

                <span className="work-orbit__satellite work-orbit__satellite--one">
                  <i />
                </span>
                <span className="work-orbit__satellite work-orbit__satellite--two">
                  <i />
                </span>

                <div className="work-orbit__disc">
                  <svg className="work-orbit__type" viewBox="0 0 300 300">
                    <defs>
                      <path
                        id="work-orbit-path"
                        d="M150,150 m-116,0 a116,116 0 1,1 232,0 a116,116 0 1,1 -232,0"
                      />
                    </defs>
                    <text>
                      <textPath href="#work-orbit-path" startOffset="0">
                        DIGITAL STUDIO • DESIGN × ENGINEERING • SINCE 2026 •
                      </textPath>
                    </text>
                  </svg>

                  <div className="work-orbit__core">
                    <span className="work-orbit__core-halo" />
                    <img src="/brand/logo.png" alt="" width="64" height="64" />
                  </div>
                </div>
              </div>

              {heroChips.map((chip) => (
                <span
                  className={`work-hero__chip work-hero__chip--${chip.position}`}
                  data-hero-chip
                  key={chip.index}
                >
                  <span className="work-hero__chip-inner">
                    <i>{chip.index}</i>
                    {chip.label}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="work-hero__ticker" aria-hidden="true">
            <div className="work-hero__ticker-track">
              {[0, 1].map((group) => (
                <div className="work-hero__ticker-group" key={group}>
                  {capabilities.map((capability) => (
                    <span className="work-hero__ticker-item" key={`${group}-${capability}`}>
                      {capability}
                      <i />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="work-collection"
          id="work-collection"
          aria-labelledby="collection-heading"
        >
          <div className="section-frame work-collection__intro" data-work-reveal>
            <div data-work-reveal-item>
              <p className="eyebrow">The collection</p>
              <h2 id="collection-heading">
                Five live products, <em>up close.</em>
              </h2>
            </div>
            <p className="work-collection__note" data-work-reveal-item>
              Each build was designed, developed and shipped in the studio. Open a card to explore
              the live project for yourself.
            </p>
          </div>

          <div
            className="section-frame work-collection__grid"
            onPointerMove={handleGridPointerMove}
          >
            {projects.map((project) => (
              <article
                className="work-project"
                id={project.slug}
                key={project.slug}
                aria-labelledby={`${project.slug}-heading`}
                data-work-reveal
              >
                <div className="work-project__card" data-work-reveal-item>
                  <a
                    className="work-project__frame"
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} live site`}
                  >
                    <span className="work-project__media">
                      <picture>
                        <source srcSet={project.image} type="image/webp" />
                        <img
                          src={project.imagePng}
                          alt={project.imageAlt}
                          width="600"
                          height="400"
                          loading="lazy"
                          decoding="async"
                        />
                      </picture>
                      <span className="work-project__shade" />
                      <span className="work-project__topline">
                        <span className="work-project__index">{project.index}</span>
                        <span className="work-project__live">
                          <i />
                          Live
                        </span>
                      </span>
                      <span className="work-project__open">
                        Open live site <span>↗</span>
                      </span>
                    </span>
                  </a>

                  <div className="work-project__body">
                    <p className="work-project__type">{project.type}</p>
                    <h3 id={`${project.slug}-heading`}>{project.name}</h3>
                    <p className="work-project__desc">{project.description}</p>

                    <ul className="work-project__stack" aria-label={`${project.name} technologies`}>
                      {project.stack.slice(0, 3).map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                      {project.stack.length > 3 ? (
                        <li
                          className="work-project__stack-more"
                          title={project.stack.slice(3).join(", ")}
                        >
                          +{project.stack.length - 3}
                        </li>
                      ) : null}
                    </ul>

                    <div className="work-project__footer">
                      <span className="work-project__domain" title={project.domain}>
                        {project.domain}
                      </span>
                      <a
                        className="work-project__link"
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit the live project <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="work-cta" aria-labelledby="work-cta-heading" data-work-reveal>
          <div className="section-frame work-cta__inner">
            <div className="work-cta__copy">
              <p className="eyebrow" data-work-reveal-item>
                Start a conversation
              </p>
              <h2 id="work-cta-heading" data-work-reveal-item>
                Have a project of your own?
              </h2>
              <p data-work-reveal-item>
                Tell us what you are building. We will help you find the clearest way to make it
                real.
              </p>
              <div className="work-cta__actions" data-work-reveal-item>
                <a className="button button--copper" href={projectInquiryHref}>
                  Start a project <span aria-hidden="true">↗</span>
                </a>
                <a className="button button--outline-dark" href="/services">
                  Explore services
                </a>
              </div>
            </div>

            <div className="work-cta__aside" data-work-reveal-item>
              <p className="work-cta__label">The studio</p>
              <p>
                Mizvanta Tech is a digital studio in Karachi, Pakistan, building websites,
                e-commerce experiences and digital products.
              </p>
            </div>

            <span className="work-cta__index" aria-hidden="true">
              MT / WORK
            </span>
          </div>
        </section>
      </main>

      <SiteFooter isHome={false} />
    </div>
  );
}

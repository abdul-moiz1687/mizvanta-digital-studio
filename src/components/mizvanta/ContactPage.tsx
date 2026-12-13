import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectInquiryType } from "@/lib/project-inquiry-schema";
import { ProjectInquiryForm } from "./ProjectInquiryForm";
import { SiteFooter, SiteHeader } from "./SiteChrome";
import "./ContactPage.css";

export function ContactPage({ initialProjectType }: { initialProjectType?: ProjectInquiryType }) {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(main);

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.fromTo(
          "[data-contact-hero-copy]",
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" },
        );
        gsap.fromTo(
          "[data-contact-hero-art]",
          { autoAlpha: 0, y: 32, rotateY: -10 },
          { autoAlpha: 1, y: 0, rotateY: 0, duration: 1.1, ease: "power3.out", delay: 0.16 },
        );

        main.querySelectorAll<HTMLElement>("[data-contact-reveal]").forEach((section) => {
          gsap.fromTo(
            section,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.72,
              ease: "power2.out",
              scrollTrigger: { trigger: section, start: "top 84%", once: true },
            },
          );
        });

        const art = main.querySelector<HTMLElement>(".contact-art__folio");
        const hero = main.querySelector<HTMLElement>(".contact-hero");
        if (art && hero) {
          gsap.to(art, {
            y: 30,
            rotateY: 5,
            ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.7 },
          });
        }
      }, main);

      return () => context.revert();
    });

    return () => motion.revert();
  }, []);

  return (
    <div className="mizvanta-site contact-page">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader isHome={false} />

      <main id="main-content" ref={mainRef}>
        <section className="contact-hero" aria-labelledby="contact-title">
          <div className="section-frame contact-hero__inner">
            <div className="contact-hero__copy">
              <p className="eyebrow" data-contact-hero-copy>
                A thoughtful start · Karachi &amp; worldwide
              </p>
              <h1 id="contact-title" data-contact-hero-copy>
                Let’s make room for a good idea.
              </h1>
              <p className="contact-hero__intro" data-contact-hero-copy>
                Tell us what you’re imagining. We’ll listen closely, ask the right questions, and
                help you find a clear way forward.
              </p>
              <div className="contact-hero__actions" data-contact-hero-copy>
                <a className="button button--copper" href="#inquiry">
                  Share your project <span aria-hidden="true">↓</span>
                </a>
                <span className="contact-hero__response">A real conversation, no obligation.</span>
              </div>
            </div>

            <div className="contact-hero__visual" data-contact-hero-art aria-hidden="true">
              <div className="contact-art__halo contact-art__halo--outer" />
              <div className="contact-art__halo contact-art__halo--inner" />
              <div className="contact-art__orbit contact-art__orbit--one" />
              <div className="contact-art__orbit contact-art__orbit--two" />
              <div className="contact-art__folio">
                <div className="contact-art__folio-edge" />
                <div className="contact-art__folio-face">
                  <span className="contact-art__folio-label">MIZVANTA · FIELD NOTES</span>
                  <span className="contact-art__folio-line contact-art__folio-line--wide" />
                  <span className="contact-art__folio-line contact-art__folio-line--short" />
                  <span className="contact-art__folio-rule" />
                  <span className="contact-art__folio-mark">M.</span>
                </div>
                <div className="contact-art__copper-leaf" />
              </div>
              <span className="contact-art__index">01 / 03</span>
              <span className="contact-art__caption">The beginning of something considered.</span>
            </div>
          </div>
          <div className="contact-hero__foot section-frame" aria-hidden="true">
            <span>Independent thinking. Thoughtful execution.</span>
            <span>
              Scroll to begin <span>↓</span>
            </span>
          </div>
        </section>

        <section className="contact-promise" aria-label="What to expect" data-contact-reveal>
          <div className="section-frame contact-promise__inner">
            <p className="eyebrow">A clear first step</p>
            <div className="contact-promise__items">
              <article>
                <span>01</span>
                <h2>Tell us the idea</h2>
                <p>A few details are enough to open the conversation.</p>
              </article>
              <article>
                <span>02</span>
                <h2>We listen first</h2>
                <p>We’ll get back to you with thoughtful questions and next steps.</p>
              </article>
              <article>
                <span>03</span>
                <h2>Find the right path</h2>
                <p>There’s no pressure to proceed until the direction feels right.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-inquiry-section" id="inquiry" aria-labelledby="inquiry-title">
          <div className="section-frame contact-inquiry-section__inner">
            <div className="contact-inquiry-section__intro" data-contact-reveal>
              <p className="eyebrow">Your next chapter</p>
              <h2 id="inquiry-title">What are you ready to create?</h2>
              <p>
                Share a little about the challenge, the ambition, or the possibility on your mind.
                We’ll take it from there.
              </p>

              <div className="contact-details">
                <div>
                  <span className="contact-details__label">Email</span>
                  <a href="mailto:mizvantatech@gmail.com">mizvantatech@gmail.com</a>
                </div>
                <div>
                  <span className="contact-details__label">WhatsApp</span>
                  <a href="https://wa.me/923170315120" target="_blank" rel="noreferrer noopener">
                    +92 317 0315120 <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <div>
                  <span className="contact-details__label">Studio</span>
                  <span>Karachi, Pakistan · Working worldwide</span>
                </div>
              </div>

              <p className="contact-inquiry-section__note">
                Your information is only used to respond to your project inquiry.
              </p>
            </div>

            <div className="contact-inquiry-section__form" data-contact-reveal>
              <ProjectInquiryForm {...(initialProjectType ? { initialProjectType } : {})} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter isHome={false} />
    </div>
  );
}

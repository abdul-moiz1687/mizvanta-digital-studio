import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectInquiryHref } from "@/lib/project-inquiry";
import { SiteFooter, SiteHeader } from "./SiteChrome";

const services = [
  "Website Design & Development",
  "E-commerce Development",
  "Custom Web Applications",
  "WordPress Development",
  "SEO & Search Visibility",
];

export function MizvantaAboutPage() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(main);

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      main.querySelectorAll<HTMLElement>("[data-about-reveal]").forEach((section) => {
        const items = gsap.utils.toArray<HTMLElement>("[data-about-reveal-item]", section);
        const targets = items.length ? items : [section];

        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.62,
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
    <div className="mizvanta-site about-page">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader isHome={false} />

      <main id="main-content" ref={mainRef}>
        <section
          className="about-hero"
          aria-labelledby="about-heading"
          data-about-reveal
        >
          <div className="section-frame about-hero__inner">
            <div className="about-hero__copy">
              <p className="eyebrow" data-about-reveal-item>
                Independent digital solutions studio · Karachi, Pakistan
              </p>
              <h1 id="about-heading" data-about-reveal-item>
                More Than Technology. <em>Solutions With Purpose.</em>
              </h1>
              <p className="about-hero__intro" data-about-reveal-item>
                Mizvanta Tech is a digital solutions studio focused on helping businesses build and
                strengthen their digital presence. We bring together design, development and search
                visibility to create practical digital experiences.
              </p>
              <a className="about-hero__scroll" href="#about-story" data-about-reveal-item>
                <span>Discover the studio</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="about-hero__mark" aria-hidden="true">
              <span>MT</span>
              <span>Digital solutions / 01</span>
            </div>
            <div className="about-hero__rule" aria-hidden="true" />
          </div>
        </section>

        <section
          className="about-story section-frame"
          id="about-story"
          aria-labelledby="story-heading"
          data-about-reveal
        >
          <p className="eyebrow" data-about-reveal-item>
            01 / Our story
          </p>
          <div className="about-story__content">
            <h2 id="story-heading" data-about-reveal-item>
              Built From a Learning Journey
            </h2>
            <p data-about-reveal-item>
              Mizvanta Tech began with a passion for web development and a growing interest in how
              technology can solve real business problems. Founded by Abdul Moiz in Karachi, the
              studio brings together technical learning, practical projects and a commitment to
              creating purposeful digital solutions.
            </p>
          </div>
        </section>

        <section
          className="about-services"
          aria-labelledby="about-services-heading"
          data-about-reveal
        >
          <div className="section-frame">
            <div className="about-services__heading">
              <p className="eyebrow" data-about-reveal-item>
                02 / What we do
              </p>
              <h2 id="about-services-heading" data-about-reveal-item>
                Digital craft, with a practical purpose.
              </h2>
            </div>
            <ol className="about-services__list">
              {services.map((service, index) => (
                <li key={service} data-about-reveal-item>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{service}</h3>
                  <span className="about-services__arrow" aria-hidden="true">
                    ↗
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="about-founder"
          id="founder"
          aria-labelledby="founder-heading"
          data-about-reveal
        >
          <div className="section-frame about-founder__inner">
            <figure className="about-founder__portrait" data-about-reveal-item>
              <picture>
                <source srcSet="/founder/abdul-moiz.webp" type="image/webp" />
                <img
                  src="/founder/abdul-moiz.png"
                  alt="Abdul Moiz, Founder & CEO of Mizvanta Tech"
                  width="600"
                  height="750"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption>
                <span>Abdul Moiz</span>
                <span>Founder &amp; CEO · Karachi</span>
              </figcaption>
            </figure>
            <div className="about-founder__copy">
              <p className="eyebrow" data-about-reveal-item>
                03 / Founder
              </p>
              <h2 id="founder-heading" data-about-reveal-item>
                A direction shaped by learning and making.
              </h2>
              <p data-about-reveal-item>
                Abdul Moiz is the Founder &amp; CEO of Mizvanta Tech. His learning journey includes
                SMIT Modern Web Application Development at Zaitoon Ashraf IT Park and DigiSkills
                training in WordPress and SEO. He continues developing practical digital projects
                and building Mizvanta Tech around that direction.
              </p>
              <div className="about-founder__training" data-about-reveal-item>
                <span>Learning</span>
                <span>SMIT · Modern Web Application Development</span>
                <span>DigiSkills · WordPress &amp; SEO</span>
              </div>
            </div>
          </div>
        </section>

        <section className="about-approach" aria-labelledby="approach-heading" data-about-reveal>
          <div className="section-frame about-approach__inner">
            <p className="eyebrow" data-about-reveal-item>
              04 / Our approach
            </p>
            <div>
              <h2 id="approach-heading" data-about-reveal-item>
                Understand. Design. Develop. Launch.
              </h2>
              <p data-about-reveal-item>
                Every project begins with understanding its purpose. We focus on clear
                communication, considered design, practical development and a structured approach
                to delivery.
              </p>
            </div>
          </div>
        </section>

        <section className="about-cta" aria-labelledby="about-cta-heading" data-about-reveal>
          <div className="section-frame about-cta__inner">
            <p className="eyebrow" data-about-reveal-item>
              A good place to begin
            </p>
            <div className="about-cta__content">
              <h2 id="about-cta-heading" data-about-reveal-item>
                Have a Digital Project in Mind?
              </h2>
              <p data-about-reveal-item>
                Let&apos;s discuss what your business needs and explore how we can build it together.
              </p>
              <a
                className="button button--ivory"
                href={projectInquiryHref}
                data-about-reveal-item
              >
                Start a project <span aria-hidden="true">↗</span>
              </a>
            </div>
            <span className="about-cta__index" aria-hidden="true">
              MT / 05
            </span>
          </div>
        </section>
      </main>

      <SiteFooter isHome={false} />
    </div>
  );
}

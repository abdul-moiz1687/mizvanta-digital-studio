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
    type: "Digital experience concept",
    description: "A bold food-brand concept with a direct route from first impression to menu.",
    art: "firebite",
    mark: "F",
    detail: "MADE FOR BIG FLAVOUR",
  },
  {
    name: "Shop.Co",
    type: "E-commerce concept",
    description: "A considered storefront concept designed to make browsing feel effortless.",
    art: "shopco",
    mark: "shop.co",
    detail: "OBJECTS FOR EVERY DAY",
  },
  {
    name: "Applio",
    type: "Product concept",
    description: "A digital product concept exploring a calmer way to bring work together.",
    art: "applio",
    mark: "a.",
    detail: "MAKE ROOM TO FOCUS",
  },
];

const processSteps = [
  { number: "01", name: "Discover", text: "We get clear on your goals, audience, and the problem to solve." },
  { number: "02", name: "Design", text: "We shape the structure and visual direction before development begins." },
  { number: "03", name: "Develop", text: "We turn the agreed direction into a polished, working digital experience." },
  { number: "04", name: "Launch", text: "We prepare your work for launch and make the next steps clear." },
];

const founderSocials = [
  { label: "Founder LinkedIn", href: "https://www.linkedin.com/in/abdul-moiz-5108b3391/" },
  { label: "GitHub", href: "https://github.com/abdul-moiz1687" },
  { label: "Personal portfolio", href: "https://abdulmoizdev.vercel.app/" },
];

const companySocials = [
  { label: "Company LinkedIn", href: "https://www.linkedin.com/company/mizvanta-tech/" },
  { label: "Instagram", href: "https://www.instagram.com/mizvanta_tech/" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596916565410" },
  { label: "X", href: "https://x.com/mizvanta_tech" },
];

function ExternalLinkList({ links }: { links: typeof founderSocials }) {
  return (
    <ul className="social-list">
      {links.map(({ label, href }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer noopener">
            {label} <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function MizvantaHomePage() {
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
              <span>Digital Studio · Worldwide &amp; PK</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#founder">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <a className="button button--small button--copper site-header__cta" href={projectInquiryHref}>
            Start a project <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main id="main-content">
        <StudioScrollSection />

        <section className="brand-statement" id="brand-statement" aria-labelledby="brand-heading">
          <div className="section-frame brand-statement__inner">
            <div className="brand-statement__lead">
              <p className="eyebrow">A creative technology studio · Pakistan &amp; worldwide</p>
              <h2 id="brand-heading">Digital experiences, built with purpose.</h2>
            </div>
            <div className="brand-statement__aside">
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

        <section className="work-section section-frame" id="work" aria-labelledby="work-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="work-heading">Ideas, explored with intent.</h2>
            </div>
            <p className="section-heading__note">
              Independent concept studies—not client case studies.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div
                  className={`project-card__art project-card__art--${project.art}`}
                  aria-hidden="true"
                >
                  <div className="project-card__mock-window">
                    <span className="project-card__mock-brand">{project.mark}</span>
                    <span className="project-card__mock-detail">{project.detail}</span>
                    <span className="project-card__mock-action">Explore <span>↗</span></span>
                    <span className="project-card__mock-shape" />
                  </div>
                  <span className="project-card__index">0{index + 1}</span>
                </div>
                <div className="project-card__copy">
                  <div>
                    <p className="eyebrow">{project.type}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section" id="services" aria-labelledby="services-heading">
          <div className="section-frame">
            <div className="section-heading section-heading--services">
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
                <article className="service-row" key={service.number}>
                  <span className="service-row__number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span className="service-row__arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section section-frame" id="approach" aria-labelledby="process-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A clear way forward</p>
              <h2 id="process-heading">From first conversation to launch.</h2>
            </div>
            <p className="section-heading__note">
              A considered process keeps the work focused and the next step visible.
            </p>
          </div>

          <ol className="process-grid">
            {processSteps.map((step) => (
              <li className="process-step" key={step.number}>
                <span className="process-step__number">{step.number}</span>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="founder-section" id="founder" aria-labelledby="founder-heading">
          <div className="section-frame founder-section__inner">
            <div className="founder-photo-wrap">
              <div
                className="founder-photo-placeholder"
                role="img"
                aria-label="Space reserved for Abdul Moiz’s founder photograph"
              >
                <span className="founder-photo-placeholder__mark" aria-hidden="true">MA</span>
                <span className="founder-photo-placeholder__label">Founder photograph</span>
                <span className="founder-photo-placeholder__note">Space reserved for your portrait</span>
              </div>
              <p className="founder-photo-caption">Abdul Moiz · Karachi, Pakistan</p>
            </div>

            <div className="founder-copy">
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

        <section className="faq-section section-frame" id="faq" aria-labelledby="faq-heading">
          <div className="faq-section__intro">
            <p className="eyebrow">A few useful answers</p>
            <h2 id="faq-heading">Good to know.</h2>
            <p>Have a different question? Tell us what you’re thinking about.</p>
            <a className="text-link" href={projectInquiryHref}>
              Ask about a project <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="faq-list">
            <details>
              <summary>What does Mizvanta Tech create?</summary>
              <p>
                We work across website design and development, e-commerce, custom web applications,
                WordPress, and SEO foundations.
              </p>
            </details>
            <details>
              <summary>How do I start a project conversation?</summary>
              <p>
                Use a Start a Project link to open your email app with a short message template, or
                message us directly on WhatsApp.
              </p>
            </details>
            <details>
              <summary>Where is Mizvanta Tech based?</summary>
              <p>Mizvanta Tech is based in Karachi, Pakistan.</p>
            </details>
            <details>
              <summary>Are the projects shown here client work?</summary>
              <p>
                Firebite, Shop.Co, and Applio are independent concept studies, clearly presented as
                concepts rather than client case studies.
              </p>
            </details>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-heading">
          <div className="section-frame contact-section__inner">
            <div>
              <p className="eyebrow">Have an idea?</p>
              <h2 id="contact-heading">Let’s make it meaningful.</h2>
              <p>Share what you’re building. We’ll take it from there, one clear step at a time.</p>
            </div>
            <div className="contact-actions">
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
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { Camera, Group, PointLight } from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ServicesPage.css";
import { SiteFooter, SiteHeader } from "./SiteChrome";

const ServicesCanvas = lazy(() => import("./ServicesCanvas"));

type SceneApi = {
  camera: Camera;
  compositions: Group[];
  invalidate: () => void;
  keyLight: PointLight;
};

const services = [
  {
    name: "Website Design & Development",
    index: "01",
    note: "A considered first impression.",
    description:
      "A business website should do more than look polished. We shape clear, responsive experiences around your brand, your audience and the next step you want people to take.",
    deliverables: [
      "UX and page structure",
      "Visual design system",
      "Responsive front-end build",
      "Launch-ready foundations",
    ],
    useCase: "For businesses ready to establish or refresh their digital presence.",
    inquiry: "Website Design & Development",
  },
  {
    name: "E-commerce Development",
    index: "02",
    note: "A better way to browse and buy.",
    description:
      "We create focused online stores that make products easy to discover and checkout straightforward, with a flexible foundation for your catalogue and day-to-day operations.",
    deliverables: [
      "Storefront experience",
      "Product and collection setup",
      "Cart and checkout flows",
      "Responsive store build",
    ],
    useCase: "For product businesses moving online or improving an existing store.",
    inquiry: "E-commerce Development",
  },
  {
    name: "Custom Web Applications",
    index: "03",
    note: "Useful tools, made around your work.",
    description:
      "When off-the-shelf tools do not fit, we design and develop purposeful web applications around the people, workflows and information your business depends on.",
    deliverables: [
      "Workflow and feature mapping",
      "Application interface design",
      "Custom front-end development",
      "Integration-ready architecture",
    ],
    useCase: "For teams that need a tailored portal, dashboard or digital product.",
    inquiry: "Custom Web Applications",
  },
  {
    name: "WordPress Development",
    index: "04",
    note: "A flexible site your team can own.",
    description:
      "A carefully built WordPress site gives your team room to publish and grow. We pair an intuitive editing experience with a distinctive design and a dependable technical setup.",
    deliverables: [
      "Custom theme and page design",
      "Content structure and editor setup",
      "Responsive WordPress build",
      "Essential performance and security setup",
    ],
    useCase: "For content-led businesses that want practical control after launch.",
    inquiry: "WordPress Development",
  },
  {
    name: "SEO & Search Visibility",
    index: "05",
    note: "A stronger foundation to be found.",
    description:
      "Good search visibility starts with a site people and search engines can understand. We improve the technical and on-page foundations that help the right audience find your work.",
    deliverables: [
      "Technical SEO review",
      "Search-friendly site structure",
      "On-page content recommendations",
      "Indexing and metadata setup",
    ],
    useCase: "For businesses improving discoverability or preparing a new site for launch.",
    inquiry: "SEO & Search Visibility",
  },
];

function serviceInquiryHref(serviceName: string) {
  const subject = `Project Inquiry - ${serviceName} | Mizvanta Tech`;
  const body = [
    "Hi Mizvanta Tech,",
    "",
    `I'd like to discuss ${serviceName}.`,
    "",
    "Project overview:",
    "Timeline (if known):",
    "Best way to reach me:",
    "",
    "Thank you.",
  ].join("\n");

  return `mailto:mizvantatech@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function setStaticServiceComposition(compositions: Group[], activeService: number) {
  compositions.forEach((composition, index) => {
    const isActive = index === activeService;
    composition.scale.setScalar(isActive ? 1 : 0.001);
    composition.position.set(0, isActive ? 0 : -0.2, 0);
    composition.rotation.set(0, 0, 0);
  });
}

export function MizvantaServicesPage() {
  const mainRef = useRef<HTMLElement>(null);
  const experienceRef = useRef<HTMLElement>(null);
  const sceneApiRef = useRef<SceneApi | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const handleSceneReady = useCallback((api: SceneApi) => {
    sceneApiRef.current = api;
    setSceneReady(true);
  }, []);

  useEffect(() => {
    const main = mainRef.current;
    const experience = experienceRef.current;
    if (!main || !experience) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(main);

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      main.querySelectorAll<HTMLElement>("[data-services-reveal]").forEach((section) => {
        const items = gsap.utils.toArray<HTMLElement>("[data-services-reveal-item]", section);
        gsap.fromTo(
          items.length ? items : [section],
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 84%", once: true },
          },
        );
      });
    });

    const chapters = gsap.utils.toArray<HTMLElement>("[data-service-chapter]", experience);
    const activeTriggers = chapters.map((chapter, index) =>
      ScrollTrigger.create({
        trigger: chapter,
        start: "top center",
        end: "bottom center",
        onEnter: () => setActiveService(index),
        onEnterBack: () => setActiveService(index),
      }),
    );

    return () => {
      activeTriggers.forEach((trigger) => trigger.kill());
      motion.revert();
    };
  }, []);

  useEffect(() => {
    const experience = experienceRef.current;
    const scene = sceneApiRef.current;
    if (
      !experience ||
      !sceneReady ||
      !scene ||
      window.innerWidth < 768 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const timeline = gsap.timeline({
      onUpdate: scene.invalidate,
      scrollTrigger: {
        trigger: experience,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.1,
      },
    });

    const { camera, compositions, keyLight } = scene;
    compositions.forEach((composition, index) => {
      gsap.set(composition.scale, {
        x: index === 0 ? 1 : 0.001,
        y: index === 0 ? 1 : 0.001,
        z: index === 0 ? 1 : 0.001,
      });
      gsap.set(composition.position, { y: index === 0 ? 0 : -0.2, x: 0 });
    });

    for (let index = 0; index < compositions.length - 1; index += 1) {
      const current = compositions[index];
      const next = compositions[index + 1];
      if (!current || !next) continue;

      timeline.to(
        current.scale,
        { x: 0.001, y: 0.001, z: 0.001, duration: 0.8, ease: "power2.inOut" },
        index,
      );
      timeline.fromTo(
        next.scale,
        { x: 0.001, y: 0.001, z: 0.001 },
        { x: 1, y: 1, z: 1, duration: 0.8, ease: "power2.inOut" },
        index + 0.2,
      );
      timeline.fromTo(
        next.position,
        { y: -0.24, x: index % 2 === 0 ? 0.18 : -0.18 },
        { y: 0, x: 0, duration: 0.9, ease: "power2.out" },
        index + 0.2,
      );
      timeline.to(
        next.rotation,
        {
          y: next.rotation.y + (index % 2 === 0 ? 0.34 : -0.34),
          duration: 1,
          ease: "power1.inOut",
        },
        index + 0.15,
      );
    }

    timeline.to(camera.position, { x: 0.32, z: 4.65, duration: 1, ease: "sine.inOut" }, 0.2);
    timeline.to(camera.position, { x: -0.28, z: 4.25, duration: 1, ease: "sine.inOut" }, 2.2);
    timeline.to(camera.position, { x: 0, z: 4.5, duration: 1, ease: "sine.inOut" }, 3.2);
    timeline.to(keyLight, { intensity: 30, duration: 1.1, ease: "sine.inOut" }, 1.6);
    timeline.to(keyLight, { intensity: 23, duration: 1.1, ease: "sine.inOut" }, 3.2);

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, [sceneReady]);

  useEffect(() => {
    const scene = sceneApiRef.current;
    if (
      !sceneReady ||
      !scene ||
      (window.innerWidth >= 768 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      return;
    }

    setStaticServiceComposition(scene.compositions, activeService);
    scene.invalidate();
  }, [activeService, sceneReady]);

  useEffect(() => {
    const experience = experienceRef.current;
    if (!experience || typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setCanvasReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    observer.observe(experience);
    return () => observer.disconnect();
  }, []);

  const handleStagePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const scene = sceneApiRef.current;
    if (
      !scene ||
      event.pointerType !== "mouse" ||
      window.innerWidth < 768 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    scene.keyLight.position.x = 3.2 + x * 0.8;
    scene.keyLight.position.y = 2.8 - y * 0.65;
    scene.invalidate();
  };

  const resetStagePointer = () => {
    const scene = sceneApiRef.current;
    if (!scene || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    scene.keyLight.position.x = 3.2;
    scene.keyLight.position.y = 2.8;
    scene.invalidate();
  };

  return (
    <div className="mizvanta-site services-page">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader isHome={false} />

      <main id="main-content" ref={mainRef}>
        <section className="services-hero" aria-labelledby="services-heading" data-services-reveal>
          <div className="section-frame services-hero__inner">
            <div className="services-hero__copy">
              <p className="eyebrow" data-services-reveal-item>
                Independent digital studio · Karachi, Pakistan
              </p>
              <h1 id="services-heading" data-services-reveal-item>
                Thoughtful digital work. <em>Built to move you forward.</em>
              </h1>
              <p className="services-hero__intro" data-services-reveal-item>
                From the first impression to the systems behind it, we bring design and technology
                together around what your business needs next.
              </p>
              <a className="services-hero__scroll" href="#service-01" data-services-reveal-item>
                <span>Explore our capabilities</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="services-hero__signature" aria-hidden="true">
              <span>MT</span>
              <span>Digital craft / 05</span>
            </div>
            <div className="services-hero__rule" aria-hidden="true" />
          </div>
        </section>

        <section
          className="services-experience"
          id="services"
          aria-label="Our five digital services"
          ref={experienceRef}
        >
          <div className="services-experience__chapters">
            {services.map((service, index) => (
              <article
                className={`service-chapter${activeService === index ? " is-active" : ""}`}
                id={`service-${service.index}`}
                key={service.name}
                data-service-chapter
                data-services-reveal
                aria-labelledby={`service-heading-${service.index}`}
              >
                <div className="service-chapter__content">
                  <p className="eyebrow" data-services-reveal-item>
                    <span>{service.index}</span> / 05 &nbsp;·&nbsp; {service.note}
                  </p>
                  <h2 id={`service-heading-${service.index}`} data-services-reveal-item>
                    {service.name}
                  </h2>
                  <p className="service-chapter__description" data-services-reveal-item>
                    {service.description}
                  </p>
                  <div className="service-chapter__details" data-services-reveal-item>
                    <div>
                      <h3>What it can include</h3>
                      <ul>
                        {service.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <p className="service-chapter__use-case">
                      <span>Good fit for</span>
                      {service.useCase}
                    </p>
                  </div>
                  <a
                    className="service-chapter__link"
                    href={serviceInquiryHref(service.inquiry)}
                    data-services-reveal-item
                  >
                    Discuss this service <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <aside
            className="services-stage"
            aria-label="Three-dimensional service studies"
            onPointerMove={handleStagePointerMove}
            onPointerLeave={resetStagePointer}
          >
            <div className="services-stage__meta" aria-hidden="true">
              <span>Selected capabilities</span>
              <span>0{activeService + 1} — 05</span>
            </div>
            <div className="services-stage__canvas">
              {canvasReady ? (
                <Suspense
                  fallback={
                    <div className="services-stage__fallback" aria-hidden="true">
                      MT
                    </div>
                  }
                >
                  <ServicesCanvas onReady={handleSceneReady} />
                </Suspense>
              ) : (
                <div className="services-stage__fallback" aria-hidden="true">
                  MT
                </div>
              )}
            </div>
            <div className="services-stage__index" aria-hidden="true">
              <span>FORM FOLLOWS PURPOSE</span>
              <span>FIG. 0{activeService + 1}</span>
            </div>
          </aside>
        </section>

        <section
          className="services-approach"
          aria-labelledby="services-approach-heading"
          data-services-reveal
        >
          <div className="section-frame services-approach__inner">
            <p className="eyebrow" data-services-reveal-item>
              One considered process
            </p>
            <div className="services-approach__main">
              <h2 id="services-approach-heading" data-services-reveal-item>
                Clear thinking at every stage.
              </h2>
              <div className="services-approach__steps">
                {[
                  ["01", "Understand", "We start with your goals, audience and constraints."],
                  ["02", "Shape", "We agree on the right direction, scope and priorities."],
                  ["03", "Build", "We bring the experience to life and refine it together."],
                  ["04", "Launch", "We prepare a thoughtful handover for what comes next."],
                ].map(([index, title, description]) => (
                  <div className="services-approach__step" key={index} data-services-reveal-item>
                    <span>{index}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="services-cta"
          aria-labelledby="services-cta-heading"
          data-services-reveal
        >
          <div className="section-frame services-cta__inner">
            <p className="eyebrow" data-services-reveal-item>
              Start with a conversation
            </p>
            <h2 id="services-cta-heading" data-services-reveal-item>
              Have a project in mind?
            </h2>
            <p data-services-reveal-item>
              Tell us what you are working toward. We will help you find a thoughtful way to build
              it.
            </p>
            <a
              className="button button--ivory"
              href={serviceInquiryHref("a digital project")}
              data-services-reveal-item
            >
              Start a project <span aria-hidden="true">↗</span>
            </a>
            <span className="services-cta__index" aria-hidden="true">
              MT / 06
            </span>
          </div>
        </section>
      </main>

      <SiteFooter isHome={false} />
    </div>
  );
}

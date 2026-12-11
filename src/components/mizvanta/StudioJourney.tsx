import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { projectInquiryHref } from "@/lib/project-inquiry";

const StudioRoomCanvas = lazy(() => import("./StudioRoomCanvas"));

const totalScenes = 5;

const sceneLabels = [
  "01 / THE ENTRANCE",
  "02 / THE DESIGN SPACE",
  "03 / THE DEVELOPMENT ZONE",
  "04 / SELECTED CONCEPTS",
  "05 / THE NEXT CHAPTER",
];

export function StudioJourney() {
  const tourRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [activeScene, setActiveScene] = useState(0);
  const [sceneEnabled, setSceneEnabled] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [isStatic, setIsStatic] = useState(false);

  const markSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactViewport = window.matchMedia("(max-width: 760px)");
    let observer: IntersectionObserver | null = null;

    const updateMode = () => {
      const staticMode = reducedMotion.matches || compactViewport.matches;
      setIsStatic(staticMode);

      if (staticMode) {
        observer?.disconnect();
        observer = null;
        setSceneEnabled(false);
        setActiveScene(0);
        progress.current = 0;
        return;
      }

      if (observer || !tourRef.current) return;
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry?.isIntersecting) {
            setSceneEnabled(true);
            observer?.disconnect();
          }
        },
        { rootMargin: "160px 0px" },
      );
      observer.observe(tourRef.current);
    };

    updateMode();
    reducedMotion.addEventListener("change", updateMode);
    compactViewport.addEventListener("change", updateMode);

    return () => {
      observer?.disconnect();
      reducedMotion.removeEventListener("change", updateMode);
      compactViewport.removeEventListener("change", updateMode);
    };
  }, []);

  useEffect(() => {
    if (isStatic || !tourRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    let previousScene = 0;
    const context = gsap.context(() => {
      gsap.to(progress, {
        current: 1,
        ease: "none",
        scrollTrigger: {
          trigger: tourRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          onUpdate: (trigger) => {
            const nextScene = Math.min(
              totalScenes - 1,
              Math.floor(trigger.progress * totalScenes),
            );
            if (nextScene !== previousScene) {
              previousScene = nextScene;
              setActiveScene(nextScene);
            }
          },
        },
      });
    }, tourRef);

    return () => context.revert();
  }, [isStatic]);

  return (
    <section
      ref={tourRef}
      aria-label="Inside the Mizvanta studio"
      className={`studio-tour${isStatic ? " studio-tour--static" : ""}`}
      id="studio-tour"
    >
      <div className="studio-tour__stage">
        <div className="studio-poster" aria-hidden="true">
          <div className="studio-poster__room">
            <div className="studio-poster__light" />
            <div className="studio-poster__board" />
            <div className="studio-poster__desk" />
            <div className="studio-poster__screen" />
            <div className="studio-poster__floor" />
          </div>
        </div>

        <div
          ref={canvasRef}
          aria-hidden="true"
          className={`studio-tour__canvas${sceneReady ? " is-ready" : ""}`}
          data-scene-ready={sceneReady ? "true" : undefined}
        >
          {sceneEnabled && !isStatic ? (
            <Suspense fallback={null}>
              <StudioRoomCanvas progress={progress} onReady={markSceneReady} />
            </Suspense>
          ) : null}
        </div>

        <a className="studio-tour__skip" href="#brand-statement">
          Skip the studio tour <span aria-hidden="true">↗</span>
        </a>

        <div className="studio-tour__copy" aria-live="polite" aria-atomic="true">
          {sceneLabels.map((label, index) => {
            const isActive = activeScene === index;
            return (
              <div
                key={label}
                aria-hidden={!isActive}
                className={`studio-tour__step${isActive ? " is-active" : ""}`}
              >
                <p className="eyebrow studio-tour__eyebrow">{label}</p>
                {index === 0 ? (
                  <h1>We create digital experiences.</h1>
                ) : (
                  <h2>
                    {
                      [
                        "We create digital experiences.",
                        "Think. Design. Create.",
                        "From idea to implementation.",
                        "Ideas made tangible.",
                        "Have an idea? Let’s build it.",
                      ][index]
                    }
                  </h2>
                )}
                {index === 0 ? (
                  <p className="studio-tour__description">
                    A creative technology studio in Karachi, building with purpose.
                  </p>
                ) : null}
                {index === 3 ? (
                  <p className="studio-tour__description">
                    Firebite · Shop.Co · Applio — independent concept studies.
                  </p>
                ) : null}
                {index === 4 ? (
                  <a
                    className="button button--copper studio-tour__cta"
                    href={projectInquiryHref}
                    tabIndex={isActive ? 0 : -1}
                  >
                    Start a project <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
            );
          })}
        </div>

        <p className="studio-tour__scroll-hint" aria-hidden="true">
          Scroll to move through our studio <span>↓</span>
        </p>
        <span className="studio-tour__index" aria-hidden="true">
          01 — 05
        </span>
      </div>
    </section>
  );
}
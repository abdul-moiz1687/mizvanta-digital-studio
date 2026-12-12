"use client";

import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectInquiryHref } from "@/lib/project-inquiry";

gsap.registerPlugin(ScrollTrigger);

const MizvantaStudio = lazy(() =>
  import("./MizvantaStudio").then(({ MizvantaStudio: Studio }) => ({ default: Studio })),
);

/** 950vh scroll track with a sticky full-screen studio. Scroll scrubs progress from 0 to 1. */
export default function StudioScrollSection() {
  const track = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [lowPower, setLowPower] = useState(false);
  const [mounted, setMounted] = useState(false);
  const activeScene = Math.min(4, Math.floor(progress * 5));

  useEffect(() => {
    setMounted(true);
    setLowPower(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useLayoutEffect(() => {
    if (!mounted || !track.current) return;
    const trigger = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 2,
      onUpdate: (self) => setProgress(self.progress),
    });
    return () => trigger.kill();
  }, [mounted]);

  return (
    <section className="studio-tour" id="studio-tour" ref={track} style={{ height: "950vh" }}>
      <div className="studio-tour__stage">
        <div className="studio-tour__canvas is-ready">
          {mounted ? (
            <Suspense fallback={<div style={{ width: "100%", height: "100%" }} />}>
              <MizvantaStudio progress={progress} lowPower={lowPower} />
            </Suspense>
          ) : null}
        </div>
        <a className="studio-tour__skip" href="#brand-statement">
          Skip the studio tour <span aria-hidden="true">↗</span>
        </a>
        <div className="studio-tour__copy studio-tour__copy--lower" aria-live="polite">
          <div className={`studio-tour__step${activeScene === 0 ? " is-active" : ""}`}>
            <p className="studio-tour__eyebrow">01 / THE ENTRANCE</p>
            <h1>We create digital experiences.</h1>
            <p className="studio-tour__description">
              A creative technology studio in Karachi, building with purpose.
            </p>
          </div>
          <div className={`studio-tour__step${activeScene === 1 ? " is-active" : ""}`}>
            <p className="studio-tour__eyebrow">02 / THE DESIGN SPACE</p>
            <h2>Think. Design. Create.</h2>
          </div>
          <div className={`studio-tour__step${activeScene === 2 ? " is-active" : ""}`}>
            <p className="studio-tour__eyebrow">03 / THE DEVELOPMENT ZONE</p>
            <h2>From idea to implementation.</h2>
          </div>
          <div className={`studio-tour__step${activeScene === 3 ? " is-active" : ""}`}>
            <p className="studio-tour__eyebrow">04 / SELECTED CONCEPTS</p>
            <h2>Ideas made tangible.</h2>
            <p className="studio-tour__description">
              Firebite · Shop.Co · Applio · TimeNest · VOIDØ — production-grade digital craft.
            </p>
          </div>
          <div className={`studio-tour__step${activeScene === 4 ? " is-active" : ""}`}>
            <p className="studio-tour__eyebrow">05 / THE NEXT CHAPTER</p>
            <h2>Have an idea? Let’s build it.</h2>
            <a className="button button--copper studio-tour__cta" href={projectInquiryHref}>
              Start a project <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <p className="studio-tour__scroll-hint" aria-hidden="true">
          Scroll to move through our studio <span>↓</span>
        </p>
        <span className="studio-tour__index" aria-hidden="true">
          0{activeScene + 1} — 05
        </span>
      </div>
    </section>
  );
}

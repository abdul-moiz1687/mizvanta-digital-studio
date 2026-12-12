"use client";

import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MizvantaStudio = lazy(() =>
  import("./MizvantaStudio").then(({ MizvantaStudio: Studio }) => ({ default: Studio })),
);

/** 600vh scroll track with a sticky full-screen studio. Scroll scrubs progress from 0 to 1. */
export default function StudioScrollSection() {
  const track = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [lowPower, setLowPower] = useState(false);
  const [mounted, setMounted] = useState(false);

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
      scrub: true,
      onUpdate: (self) => setProgress(self.progress),
    });
    return () => trigger.kill();
  }, [mounted]);

  return (
    <section
      ref={track}
      aria-label="Inside the Mizvanta studio"
      id="studio-tour"
      style={{ height: "600vh" }}
    >
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
        {mounted ? (
          <Suspense fallback={<div style={{ width: "100%", height: "100%" }} />}>
            <MizvantaStudio progress={progress} lowPower={lowPower} />
          </Suspense>
        ) : null}
      </div>
    </section>
  );
}

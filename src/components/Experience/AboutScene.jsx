"use client";

import { forwardRef, useRef } from "react";
import { useGSAP } from "@gsap/react";
import SceneTransition from "@/components/SceneTransition";
import { animateAboutIn } from "@/animations/introAnimations";
import dawgs from "@/img/dawgs.webp";

const ABOUT = {
  eyebrow: "DOSSIER // 01",
  heading: "Two days.\nOne exposed sector.",
  body: "Seize da Flaq drops hundreds of hackers into a live sandbox built to fail in interesting ways. The city runs hot — bring a crew, a laptop, and a plan you're willing to abandon the second it stops working.",
};

const stats = [
  { label: "DATES", value: "21-22 NOV 2026" },
  { label: "VENUE", value: "GLA University, Mathura" },
  { label: "ORGANIZER", value: "Cyberonites Club" },
  { label: "TEAM SIZE", value: "1-3" },
  { label: "DURATION", value: "18 HOURS CTF" },
];

const AboutScene = forwardRef(function AboutScene({ isActive }, ref) {
  const eyebrowRef = useRef(null);
  const headingRef = useRef(null);
  const bodyRef = useRef(null);
  const rowsRef = useRef([]);
  const imageWrapRef = useRef(null);
  const overlayRef = useRef(null);

  useGSAP(() => {
    if (!isActive) return undefined;

    const headingLines =
      headingRef.current?.querySelectorAll(".line-inner") ?? [];

    const tl = animateAboutIn({
      eyebrow: eyebrowRef.current,
      headingLines,
      body: bodyRef.current,
      image: imageWrapRef.current,
      overlay: overlayRef.current,
      statRows: rowsRef.current,
    });

    return () => tl.kill();
  }, [isActive]);

  return (
    <SceneTransition ref={ref} showHud={false}>
      <div className="relative h-full w-full overflow-hidden">
        <div
          ref={imageWrapRef}
          className="absolute inset-0 bg-cover bg-center scale-[1.06]"
          style={{ backgroundImage: `url(${dawgs.src})` }}
        />

        <div
          ref={overlayRef}
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.55) 38%, rgba(10,10,10,0.15) 62%, rgba(10,10,10,0.35) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 sm:h-76"
          style={{
            background: "linear-gradient(180deg, transparent 0%, #0A0A0A 100%)",
          }}
        />

        <div className="relative z-10 flex h-full w-full flex-col justify-end px-6 sm:px-12 lg:px-20 pb-14 lg:pb-20">
          <h2
            ref={headingRef}
            className="font-pricedown tracking-wide text-[11vw] sm:text-6xl lg:text-7xl leading-[0.92] text-sand max-w-3xl"
            style={{ textShadow: "0 8px 40px rgba(0,0,0,0.55)" }}
          >
            {ABOUT.heading.split("\n").map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <span className="line-inner block">{line}</span>
              </span>
            ))}
          </h2>

          <p
            ref={bodyRef}
            className="mt-6 max-w-md font-body text-sand-dim text-[16px] leading-relaxed"
          >
            {ABOUT.body}
          </p>

          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-sand/15 pt-6">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                ref={(el) => (rowsRef.current[i] = el)}
                className="flex flex-col gap-1 font-mono-ui text-[11px] tracking-[0.15em]"
              >
                <span className="text-sand-dim">{stat.label}</span>
                <span className="text-sand font-body">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SceneTransition>
  );
});

export default AboutScene;

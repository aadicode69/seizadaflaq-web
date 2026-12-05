"use client";

import { forwardRef, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SceneTransition from "@/components/SceneTransition";
import AlumniCard from "@/components/alumni/AlumniCard";
import { alumniList } from "@/data/alumni";
import beach from "@/img/cityrise.webp";

const AlumniScene = forwardRef(function AlumniScene({ isActive }, ref) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      if (!isActive) return undefined;

      const tl = gsap.timeline();
      tl.from(".alumni-title", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      })
        .from(
          ".alumni-sub",
          { y: 16, opacity: 0, duration: 0.5, ease: "power3.out" },
          0.2,
        )
        .from(
          ".alumni-card",
          {
            y: 60,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.35,
        );

      return () => tl.kill();
    },
    { scope: containerRef, dependencies: [isActive] },
  );

  return (
    <SceneTransition ref={ref} bgImage={beach} bgAlt="" showHud={false}>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/55 to-ink/90" />

      <div
        ref={containerRef}
        className="relative flex h-full w-full flex-col justify-center gap-8 overflow-y-auto px-6 py-10 sm:px-12 lg:px-20"
      >
        <header className="shrink-0">
          <h2 className="alumni-title font-pricedown text-[13vw] sm:text-6xl lg:text-7xl leading-[0.9] tracking-wide text-[#F5EAD8]">
            OUR ALUMNI
          </h2>
          <p className="alumni-sub mt-3 max-w-xl font-body text-sm sm:text-base text-[#F5EAD8]/75">
            The legends who started here. Tap a card to open their pass.
          </p>
        </header>

        <ul className="grid shrink-0 grid-cols-2 gap-4 pt-8 sm:gap-6 lg:grid-cols-4">
          {alumniList.map((a, i) => (
            <AlumniCard key={a.slug} alumnus={a} index={i} />
          ))}
        </ul>
      </div>
    </SceneTransition>
  );
});

export default AlumniScene;
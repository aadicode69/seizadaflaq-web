"use client";

import { forwardRef, useRef } from "react";
import { useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import SceneTransition from "@/components/SceneTransition";
import { eventData } from "@/data/eventData";
import { animateIntroIn } from "@/animations/introAnimations";
import { splitChars, attachMagnetic } from "@/animations/sharedAnimations";
import duo from "@/img/duo.webp";
import Link from "next/link";

const IntroScene = forwardRef(function IntroScene(
  { isActive, onEnter, reduced },
  ref,
) {
  const bgRef = useRef(null);
  const gradientRef = useRef(null);
  const palmsRef = useRef(null);
  const hudTopRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const scrollHintRef = useRef(null);
  const bottomBarRef = useRef(null);
  const router = useRouter();

  useGSAP(() => {
    if (!isActive) return undefined;

    const { chars, revert } = splitChars(titleRef.current);

    const tl = animateIntroIn({
      bg: reduced ? null : bgRef.current,
      gradient: gradientRef.current,
      palms: palmsRef.current,
      hudTop: hudTopRef.current,
      chars,
      subtitle: subtitleRef.current,
      cta: ctaRef.current,
      nav: scrollHintRef.current,
    });

    const detachMagnetic = attachMagnetic(ctaRef.current, 0.3);

    gsap.fromTo(
      bottomBarRef.current,
      {
        opacity: 0,
        y: 35,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.35,
        ease: "power4.out",
      },
    );

    return () => {
      tl.kill();
      detachMagnetic();
      revert();

      gsap.killTweensOf(bottomBarRef.current);
    };
  }, [isActive, reduced]);

  return (
    <SceneTransition
      ref={ref}
      bgImage={duo}
      bgAlt="Sector 305 skyline at dusk"
      bgRef={bgRef}
      priority
      showHud={false}
    >
      <div
        ref={gradientRef}
        className="absolute inset-0 bg-gradient-to-b from-ink/70 via-transparent to-ink opacity-0"
      />

      <div
        ref={palmsRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-ink to-transparent"
      />

      <div
        ref={hudTopRef}
        className="absolute left-6 top-6 font-mono-ui text-[10px] tracking-[0.25em] text-sand-dim sm:left-8 sm:top-8"
      >
        <p className="text-sand">{eventData.code}</p>
        <p className="text-cyan/70">{eventData.venue.coords}</p>
      </div>

      <div className="flex h-full w-full flex-col items-center justify-center px-6 pb-[170px] text-center sm:pb-[155px]">
        <h1
          ref={titleRef}
          className="font-pricedown text-[20vw] font-extrabold lowercase leading-[0.85] tracking-tight text-sand sm:text-[15vw] lg:text-[12vw]"
        >
          {eventData.name}
        </h1>

        <p
          ref={subtitleRef}
          className="mt-6 max-w-md font-display text-base text-sand-dim sm:text-lg"
        >
          {eventData.tagline}
        </p>
      </div>

      {/* Bottom registration strip */}
      <div
        ref={bottomBarRef}
        className="absolute bottom-4 left-1/2 z-30 w-[calc(100%-32px)] max-w-275 -translate-x-1/2 sm:bottom-5 sm:w-[calc(100%-64px)]"
      >
        <div className="grid min-h-23 grid-cols-1 items-center px-6 py-5 sm:grid-cols-3 sm:px-8 sm:py-4">
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <span className="font-pricedown text-[25px] uppercase leading-none tracking-[0.04em] text-[#F5EAD8]">
              RVSP Phase Begins
            </span>

            <span className="mt-2 font-display text-[10px] uppercase tracking-widest text-[#F5EAD8]/45">
              Grand Finale - 21st November 2026
            </span>
          </div>
          <div className="flex justify-center py-2 sm:py-0">
            <button
              type="button"
              onClick={() => router.push("/pre-screening/results")}
              className="inline-flex h-12 w-50 items-center justify-center rounded-full bg-[#F8C4D5] px-6 font-pricedown text-[22px] tracking-normal text-[#493451] transition-all duration-300 hover:scale-[1.02] hover:bg-[#F5B9CC] uppercase"
            >
              <span>Check Results</span>
            </button>
          </div>
          <div className="flex flex-col items-center justify-center sm:items-end">
            <span className="mb-2 font-display text-[10px] uppercase tracking-widest text-[#F5EAD8]/40">
              Event Partner
            </span>

            <div className="flex items-center">
              <img
                src="https://d8it4huxumps7.cloudfront.net/uploads/images/unstop/branding-guidelines/logos/blue/Unstop-Logo-Blue-Small.png"
                alt="Unstop"
                className="h-auto w-[85px] opacity-50 brightness-0 invert-[88%] sepia-[12%] saturate-[25%] hue-rotate-[350deg]"
              />
            </div>
          </div>
        </div>
      </div>
    </SceneTransition>
  );
});

export default IntroScene;

"use client";

import { forwardRef, useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";
import SceneTransition from "@/components/SceneTransition";
import { animateHighlightsIn } from "@/animations/introAnimations";
import track from "@/img/track.webp";

gsap.registerPlugin(MotionPathPlugin);

/**
 * Timeline data lives here now — no eventData/data-file dependency.
 * `pos` is % position within the track viewBox (1000x600, so viewBox
 * coords are x*10, y*6). `date` drives auto status. `align` controls
 * which way each splash card unfolds so edge stages never clip.
 * Every card now unfolds BELOW its pin, regardless of where the pin
 * sits on the track — no more top/bottom flip-flop.
 */
const TIMELINE_EVENTS = [
  {
    id: "launch",
    index: "01",
    date: new Date("2026-08-15T10:00:00"),
    dateLabel: "15 AUG",
    timeLabel: "10:00 AM",
    title: "Event Launch",
    pos: { x: 7, y: 74 },
    align: "start",
  },
  {
    id: "reg-end",
    index: "02",
    date: new Date("2026-10-16T15:00:00"),
    dateLabel: "16 OCT",
    timeLabel: "3:00 PM",
    title: "Registration Ends",
    pos: { x: 23, y: 14 },
    align: "center",
  },
  {
    id: "prescreen",
    index: "03",
    date: new Date("2026-10-16T16:00:00"),
    dateLabel: "16 OCT",
    timeLabel: "4:00 PM",
    title: "Pre-Screening Begins",
    pos: { x: 40, y: 70 },
    align: "center",
  },
  {
    id: "top-performers",
    index: "04",
    date: new Date("2026-10-20T00:00:00"),
    dateLabel: "20 OCT",
    timeLabel: "ALL DAY",
    title: "Top Performers Revealed",
    pos: { x: 57, y: 13 },
    align: "center",
  },
  {
    id: "rsvp-deadline",
    index: "05",
    date: new Date("2026-10-31T23:59:00"),
    dateLabel: "31 OCT",
    timeLabel: "11:59 PM",
    title: "RSVP Deadline",
    pos: { x: 75, y: 68 },
    align: "center",
  },
  {
    id: "finale",
    index: "06",
    date: new Date("2026-11-21T00:00:00"),
    dateLabel: "21 NOV",
    timeLabel: "ONSITE",
    title: "Seize da Flaq",
    pos: { x: 92, y: 20 },
    align: "end",
    isFinale: true,
  },
];

const LEGS = [
  "M70,444 C155,300 168,190 230,84",
  "M230,84 C305,10 330,340 400,420",
  "M400,420 C450,500 490,100 570,78",
  "M570,78 C635,40 705,380 750,408",
  "M750,408 C820,440 860,230 920,120",
];

const PIN_CLIP = "polygon(0% 0%, 100% 0%, 100% 82%, 50% 58%, 0% 82%)";
const SPLASH = [
  "polygon(9% 0%, 91% 5%, 100% 46%, 93% 100%, 7% 95%, 0% 52%)",
  "polygon(4% 9%, 86% 0%, 100% 58%, 89% 100%, 5% 93%, 0% 42%)",
];

const CARD_TILT = [
  "-1.4deg",
  "0.9deg",
  "-0.8deg",
  "1.3deg",
  "-1.1deg",
  "1.6deg",
];

const HighlightsScene = forwardRef(function HighlightsScene({ isActive }, ref) {
  const containerRef = useRef(null);
  const legsRef = useRef([]);
  const tickRefs = useRef([]);
  const tipRefs = useRef([]);
  const nodesRef = useRef([]);

  useGSAP(
    () => {
      if (!isActive) return undefined;

      const master = gsap.timeline();
      const introTl = animateHighlightsIn({ cards: nodesRef.current });
      master.add(introTl, 0);

      const legDuration = 0.85;
      const startPad = 0.35;

      legsRef.current.forEach((leg, i) => {
        if (!leg) return;
        const length = leg.getTotalLength();
        gsap.set(leg, { strokeDasharray: length, strokeDashoffset: length });
        const t0 = startPad + i * legDuration;

        master.to(
          leg,
          { strokeDashoffset: 0, duration: legDuration, ease: "power1.inOut" },
          t0,
        );

        const tip = tipRefs.current[i];
        if (tip) {
          master.set(tip, { opacity: 1 }, t0);
          master.to(
            tip,
            {
              motionPath: { path: leg, align: leg, alignOrigin: [0.5, 0.5] },
              duration: legDuration,
              ease: "power1.inOut",
            },
            t0,
          );
          // Sloshing wobble while it travels — sells the "liquid" read.
          master.to(
            tip,
            {
              scaleY: 1.35,
              scaleX: 0.8,
              duration: 0.16,
              repeat: 4,
              yoyo: true,
              ease: "sine.inOut",
            },
            t0,
          );
          master.to(
            tip,
            { opacity: 0, duration: 0.25 },
            t0 + legDuration - 0.05,
          );
        }

        const tick = tickRefs.current[i];
        if (tick) {
          master.fromTo(
            tick,
            { opacity: 0 },
            { opacity: 1, duration: 0.3, ease: "power1.out" },
            t0 + legDuration - 0.1,
          );
        }
      });

      return () => master.kill();
    },
    { scope: containerRef, dependencies: [isActive] },
  );

  return (
    <SceneTransition
      ref={ref}
      bgImage={track}
      bgAlt=""
      showHud={false}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/55 to-ink/90" />

      <div
        ref={containerRef}
        className="relative flex h-full w-full flex-col px-6 sm:px-12 lg:px-20 py-8 lg:py-10"
      >
        <h2 className="font-pricedown text-[#F5EAD8] text-[13vw] sm:text-6xl lg:text-7xl leading-[0.9] tracking-wide mb-3 lg:mb-5 shrink-0">
          THE ROAD TO THE FLAG
        </h2>

        {/* Stage — no scroll, fills remaining space */}
        <div className="relative flex-1 min-h-0">
          <svg
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="liquidGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#a5f3fc" />
                <stop offset="45%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#0e7490" />
              </linearGradient>

              <filter
                id="liquidWobble"
                x="-30%"
                y="-30%"
                width="160%"
                height="160%"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.015 0.12"
                  numOctaves="2"
                  seed="4"
                  result="noise"
                >
                  <animate
                    attributeName="baseFrequency"
                    dur="5.5s"
                    values="0.015 0.12;0.02 0.15;0.015 0.12"
                    repeatCount="indefinite"
                  />
                </feTurbulence>
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="2.5"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>

            {LEGS.map((d, i) => (
              <path
                key={`base-${i}`}
                d={d}
                fill="none"
                stroke="var(--color-sand, #e7e0d3)"
                strokeOpacity="0.14"
                strokeWidth="6"
                strokeLinecap="round"
              />
            ))}
          </svg>

          {TIMELINE_EVENTS.map((item, i) => {
            const translateX = item.align === "center" ? "-50%" : "0%";

            return (
              <div
                key={item.id}
                ref={(el) => (nodesRef.current[i] = el)}
                className="group absolute -translate-y-1/2 -translate-x-1/2"
                style={{ left: `${item.pos.x}%`, top: `${item.pos.y}%` }}
              >
                <div className="relative flex flex-col items-center">
                  <span className="relative flex h-8 w-9 sm:h-9 sm:w-10 shrink-0 items-start justify-center pt-1.5">
                    <span
                      className="absolute inset-0 bg-[#F5EAD8] shadow-[3px_3px_0_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:-translate-y-0.5"
                      style={{ clipPath: PIN_CLIP }}
                    />
                    <span className="relative z-10 font-display text-[10px] sm:text-[11px] tracking-[0.1em] text-black">
                      {item.index}
                    </span>
                  </span>
                  <div
                    className={[
                      "absolute top-full mt-1.5 border border-sand/20 bg-[#F5EAD8] shadow-[5px_5px_0_rgba(0,0,0,0.5)] px-4 py-3 w-[50vw] sm:w-52 lg:w-60",
                      item.align === "start"
                        ? "left-0"
                        : item.align === "end"
                          ? "right-0"
                          : "left-1/2",
                    ].join(" ")}
                    style={{
                      clipPath: SPLASH[i % 2],
                      transform: `translateX(${translateX}) rotate(${CARD_TILT[i % CARD_TILT.length]})`,
                    }}
                  >
                    <div className="flex flex-col items-center text-center px-2">
                      <div className="font-body text-[9px] sm:text-[10px] tracking-[0.15em] text-black mb-0.5 whitespace-nowrap">
                        {item.dateLabel} · {item.timeLabel}
                      </div>
                      <div
                        className={[
                          "uppercase leading-tight text-balance break-words",
                          item.isFinale
                            ? "font-pricedown text-magenta text-sm sm:text-lg lg:text-2xl italic"
                            : "font-display text-black text-sm sm:text-sm lg:text-base",
                        ].join(" ")}
                      >
                        {item.title}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneTransition>
  );
});

export default HighlightsScene;

"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SceneTransition from "@/components/SceneTransition";
import { animateHighlightsIn } from "@/animations/introAnimations";
import track from "@/img/track.webp";

// Change this to your real registration route/link
const REGISTER_HREF = "/register";

/**
 * Each event = a milestone. `phase` / `desc` describe what is going on
 * AFTER that milestone passes (until the next one). Current phase is
 * derived from the clock, nothing is hardcoded.
 */
const TIMELINE_EVENTS = [
  {
    id: "launch",
    index: "01",
    date: new Date("2026-08-15T10:00:00"),
    timeLabel: "10:00 AM",
    title: "Event Launch",
    phase: "Registrations Open",
    desc: "Squad up and lock your spot before the gates close.",
  },
  {
    id: "reg-end",
    index: "02",
    date: new Date("2026-10-16T15:00:00"),
    timeLabel: "3:00 PM",
    title: "Registration Ends",
    phase: "Registrations Closed",
    desc: "Doors are shut. Pre-screening is about to begin.",
  },
  {
    id: "prescreen",
    index: "03",
    date: new Date("2026-10-16T16:00:00"),
    timeLabel: "4:00 PM",
    title: "Pre-Screening Begins",
    phase: "Pre-Screening Live",
    desc: "Qualifier round is on. Solve fast, climb the board.",
  },
  {
    id: "top-performers",
    index: "04",
    date: new Date("2026-10-21T00:00:00"),
    timeLabel: "ALL DAY",
    title: "Top Performers Revealed",
    phase: "RSVP Window Open",
    desc: "Finalists are out. Confirm your seat before the deadline.",
  },
  {
    id: "rsvp-deadline",
    index: "05",
    date: new Date("2026-10-31T23:59:00"),
    timeLabel: "11:59 PM",
    title: "RSVP Deadline",
    phase: "Final Countdown",
    desc: "Everything is locked in. Get ready for the finale.",
  },
  {
    id: "finale",
    index: "06",
    date: new Date("2026-11-21T00:00:00"),
    timeLabel: "ONSITE",
    title: "Seize da Flaq",
    phase: "Seize da Flaq — Live",
    desc: "The finale is here. Go grab that flag.",
    isFinale: true,
  },
];

const PRE_PHASE = {
  phase: "Coming Soon",
  desc: "Something big is loading. Stay tuned.",
};

const pad = (n) => String(n).padStart(2, "0");
const fmtDate = (d) =>
  d
    .toLocaleDateString("en-GB", { day: "numeric", month: "short" })
    .toUpperCase();

/** Works out current phase, next milestone and track progress from `now` (ms). */
function getPhaseState(now) {
  let ci = -1;
  TIMELINE_EVENTS.forEach((e, i) => {
    if (now >= e.date.getTime()) ci = i;
  });

  const current = ci >= 0 ? TIMELINE_EVENTS[ci] : null;
  const next = TIMELINE_EVENTS[ci + 1] ?? null;

  let progress = 0;
  if (ci >= 0) {
    if (!next) progress = 1;
    else {
      const span = next.date.getTime() - current.date.getTime();
      const frac = Math.min(
        1,
        Math.max(0, (now - current.date.getTime()) / span),
      );
      progress = (ci + frac) / (TIMELINE_EVENTS.length - 1);
    }
  }

  const launch = TIMELINE_EVENTS[0].date.getTime();
  const regEnd = TIMELINE_EVENTS[1].date.getTime();

  return {
    ci,
    current,
    next,
    progress,
    info: current ?? PRE_PHASE,
    regOpen: now >= launch && now < regEnd,
  };
}

function getCountdown(target, now) {
  const diff = Math.max(0, target - now);
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

function CountBox({ value, label }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-white/20 bg-white/10 px-3 py-3 sm:px-4 backdrop-blur-md min-w-[62px] sm:min-w-[76px]">
      <span className="font-pricedown text-3xl sm:text-4xl lg:text-5xl leading-none text-[#F5EAD8] tabular-nums">
        {value}
      </span>
      <span className="mt-1 font-body text-[9px] sm:text-[10px] tracking-[0.2em] text-[#F5EAD8]/70">
        {label}
      </span>
    </div>
  );
}

const HighlightsScene = forwardRef(function HighlightsScene({ isActive }, ref) {
  const containerRef = useRef(null);
  const nodesRef = useRef([]);
  const [now, setNow] = useState(null); // null until mounted → no hydration mismatch

  // live clock
  useEffect(() => {
    setNow(Date.now());
    if (!isActive) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [isActive]);

  useGSAP(
    () => {
      if (!isActive) return undefined;
      const master = gsap.timeline();
      master.add(animateHighlightsIn({ cards: nodesRef.current }), 0);
      master.from(
        ".phase-card",
        { y: 40, opacity: 0, duration: 0.7, ease: "power3.out" },
        0.3,
      );
      master.from(
        ".reg-cta",
        { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" },
        0.6,
      );
      return () => master.kill();
    },
    { scope: containerRef, dependencies: [isActive] },
  );

  const ready = now !== null;
  const { ci, next, progress, info, regOpen } = getPhaseState(ready ? now : 0);
  const cd = ready && next ? getCountdown(next.date.getTime(), now) : null;
  const bgSrc = track?.src ?? track;

  return (
    <SceneTransition ref={ref} bgImage={track} bgAlt="" showHud={false}>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/55 to-ink/90" />

      <div
        ref={containerRef}
        className="relative flex h-full w-full flex-col gap-5 overflow-y-auto px-5 sm:px-12 lg:px-20 py-8 lg:py-10"
      >
        <h2 className="font-pricedown text-[#F5EAD8] text-[13vw] sm:text-6xl lg:text-7xl leading-[0.9] tracking-wide shrink-0">
          THE ROAD TO THE FLAG
        </h2>

        {/* ───────── TIMELINE ───────── */}
        <div className="relative flex shrink-0 flex-col gap-4 lg:block lg:h-[330px]">
          {/* track: vertical on mobile */}
          <div className="absolute bottom-2 left-[7px] top-2 w-0.5 rounded-full bg-white/15 lg:hidden">
            <div
              className="w-full rounded-full bg-linear-to-b from-[#F4ECDD] to-[#FF2E88] shadow-[0_0_10px_rgba(34,211,238,0.7)] transition-[height] duration-1000 ease-linear"
              style={{ height: `${progress * 100}%` }}
            />
          </div>

          {/* track: horizontal on lg+ */}
          <div className="absolute left-[8.333%] right-[8.333%] top-1/2 hidden h-[3px] -translate-y-1/2 rounded-full bg-white/15 lg:block">
            <div
              className="h-full rounded-full bg-linear-to-r from-[#F4ECDD] to-[#FF2E88] shadow-[0_0_14px_rgba(34,211,238,0.8)] transition-[width] duration-1000 ease-linear"
              style={{ width: `${progress * 100}%` }}
            />
          </div>

          {TIMELINE_EVENTS.map((item, i) => {
            const status = !ready
              ? "upcoming"
              : i < ci
                ? "done"
                : i === ci
                  ? "current"
                  : "upcoming";
            const up = i % 2 === 0; // even = above the line, odd = below

            return (
              <div
                key={item.id}
                ref={(el) => (nodesRef.current[i] = el)}
                className="relative pl-8 lg:absolute lg:top-0 lg:h-full lg:w-[16.666%] lg:left-[var(--l)] lg:pl-0"
                style={{ "--l": `${i * 16.666}%` }}
              >
                {/* dot on the line */}
                <span
                  className={[
                    "absolute left-0 top-1/2 z-10 h-4 w-4 -translate-y-1/2 rounded-full lg:left-1/2 lg:-translate-x-1/2",
                    status === "done" &&
                      "bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.8)]",
                    status === "current" &&
                      "bg-magenta shadow-[0_0_20px_rgba(255,0,128,0.9)]",
                    status === "upcoming" && "bg-zinc-500/50 backdrop-blur-xl",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {status === "current" && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-magenta/70" />
                  )}
                </span>

                {/* stem: dot → card (lg only) */}
                <span
                  className={[
                    "absolute left-1/2 hidden h-6 w-px -translate-x-1/2 bg-gradient-to-b lg:block",
                    up
                      ? "bottom-1/2 mb-2 from-transparent to-white/40"
                      : "top-1/2 mt-2 from-white/40 to-transparent",
                  ].join(" ")}
                />

                {/* glass card, no border, just a soft shadow */}
                <div
                  className={[
                    "relative w-full rounded-2xl px-4 py-3 text-left backdrop-blur-xl transition-all duration-300 lg:absolute lg:left-1/2 lg:w-[140%] lg:-translate-x-1/2 lg:text-center",
                    up ? "lg:bottom-1/2 lg:mb-8" : "lg:top-1/2 lg:mt-8",
                    status === "current"
                      ? "bg-white/20 shadow-[0_14px_44px_rgba(255,0,128,0.35)]"
                      : "bg-white/10 shadow-[0_14px_40px_rgba(0,0,0,0.5)]",
                    status === "done" && "opacity-60",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <div className="font-body text-[9px] sm:text-[10px] tracking-[0.18em] text-[#F5EAD8]/70 whitespace-nowrap">
                    {fmtDate(item.date)} · {item.timeLabel}
                  </div>
                  <div
                    className={[
                      "mt-1 uppercase leading-tight text-balance",
                      item.isFinale
                        ? "font-pricedown italic text-magenta text-lg lg:text-xl"
                        : "font-display text-[#F5EAD8] text-xs lg:text-[13px]",
                    ].join(" ")}
                  >
                    {item.title}
                  </div>
                  {status === "current" && (
                    <div className="mt-1.5 font-body text-[9px] tracking-[0.25em] text-magenta">
                      ● NOW
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ───────── CURRENT PHASE CARD ───────── */}
        <div className="phase-card relative shrink-0 overflow-hidden rounded-3xl border-y border-white/30 shadow-[0_8px_40px_rgba(0,0,0,0.5)]">
          <div
            className="absolute inset-0 scale-110 bg-cover bg-center blur-[3px]"/>
          <div className="absolute inset-0 backdrop-blur-[1.5px]" />

          <div className="relative grid gap-6 p-4 sm:p-6 md:grid-cols-2 md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-sm border-y border-white/25 bg-white/10 px-3 py-1 font-body text-[10px] tracking-[0.25em] text-[#F5EAD8] backdrop-blur-md">
                CURRENT PHASE
              </span>
              <h3 className="mt-3 font-pricedown text-4xl sm:text-5xl lg:text-6xl leading-[0.95] text-[#F5EAD8]">
                {info.phase.toUpperCase()}
              </h3>
              <p className="mt-2 max-w-md font-body text-sm sm:text-base text-[#F5EAD8]/80">
                {info.desc}
              </p>
            </div>

            <div className="md:justify-self-end">
              <div className="mb-2 font-display text-[10px] sm:text-xs tracking-[0.25em] text-[#F5EAD8]/50 md:text-right">
                {next
                  ? `${next.title.toUpperCase()} IN`
                  : "SEE YOU ON THE GRID"}
              </div>
              {next ? (
                <div className="flex gap-2 sm:gap-3 md:justify-end">
                  <CountBox value={cd ? pad(cd.d) : "--"} label="DAYS" />
                  <CountBox value={cd ? pad(cd.h) : "--"} label="HRS" />
                  <CountBox value={cd ? pad(cd.m) : "--"} label="MIN" />
                  <CountBox value={cd ? pad(cd.s) : "--"} label="SEC" />
                </div>
              ) : (
                <div className="font-pricedown text-3xl text-magenta md:text-right">
                  IT&apos;S GO TIME
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </SceneTransition>
  );
});

export default HighlightsScene;

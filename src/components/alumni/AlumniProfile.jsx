"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import bg from "@/img/cityrise.webp";
import fallbackPhoto from "@/img/alumni.webp";
import logo from "@/img/logo.png";

function Tile({ label, value, className = "" }) {
  return (
    <div
      className={`t-item min-w-0 rounded-2xl bg-white/[0.07] px-4 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.3)] backdrop-blur-md ${className}`}
    >
      <div className="font-body text-[9px] lg:text-[10px] tracking-[0.3em] text-[#F5EAD8]/50">
        {label}
      </div>
      <div className="mt-1 font-display text-sm lg:text-base uppercase leading-tight text-[#F5EAD8]">
        {value}
      </div>
    </div>
  );
}

export default function AlumniProfile({ alumnus }) {
  const rootRef = useRef(null);
  const a = alumnus;
  const num = a.passId.split("-").pop();
  const firstName = a.name.split(" ")[0].toUpperCase();

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".t-card", { y: 40, opacity: 0, duration: 0.7 })
        .from(".t-photo", { scale: 1.1, opacity: 0, duration: 0.9 }, 0.1)
        .from(
          ".t-item",
          { y: 14, opacity: 0, duration: 0.45, stagger: 0.05 },
          0.3,
        );
      return () => tl.kill();
    },
    { scope: rootRef },
  );

  return (
    <main
      ref={rootRef}
      data-lenis-prevent
      className="fixed inset-0 overflow-y-auto overflow-x-hidden bg-ink"
    >
      {/* background */}
      <div className="fixed inset-0">
        <Image
          src={bg}
          alt=""
          fill
          priority
          placeholder="blur"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/60 to-ink/95" />
      </div>

      <div className="relative mx-auto flex min-h-full max-w-7xl flex-col justify-center gap-4 px-4 py-5 sm:px-8">
        <Link
          href="/"
          className="t-item w-fit rounded-full bg-white/10 px-4 py-2 font-body text-[10px] tracking-[0.3em] text-[#F5EAD8] backdrop-blur-md transition hover:bg-white/20"
        >
          ← BACK
        </Link>

        {/* heading */}
        <div className="t-item flex flex-col gap-1.5">
          <span className="flex items-center gap-3 font-body text-[9px] lg:text-[10px] tracking-[0.4em] text-[#F5EAD8]/60">
            <span className="h-px w-8 bg-gradient-to-r from-magenta to-transparent" />
            SEIZE DA FLAQ · ALUMNI SPOTLIGHT
          </span>
          <h2 className="font-pricedown text-[clamp(2rem,4.2vw,3.5rem)] leading-[0.95] tracking-wide text-[#F5EAD8]">
            WELCOME BACK,{" "}
            <span className="text-[#FF2E88] drop-shadow-[0_0_18px_rgba(255,46,136,0.6)]">
              {firstName}
            </span>
          </h2>
        </div>

        <article className="t-card relative grid overflow-hidden rounded-[2rem] bg-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop-blur-2xl md:grid-cols-[auto_minmax(0,1fr)]">
          <div className="absolute inset-x-0 top-0 z-20 h-1.5 bg-gradient-to-r from-magenta via-orange-400 to-yellow-300" />

          {/* ghost number */}
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-12 -right-3 select-none font-pricedown text-[17rem] leading-none text-white/[0.04]"
          >
            {num}
          </span>

          {/* PHOTO */}
          <div className="relative flex flex-col justify-center gap-4 p-5 pt-6 sm:p-6 md:w-[340px] lg:w-[400px]">
            <div className="t-photo relative mx-auto aspect-square w-full max-w-[400px] overflow-hidden rounded-3xl bg-black/40 shadow-[0_20px_50px_rgba(0,0,0,0.55)] ring-1 ring-inset ring-white/20">
              <Image
                src={a.photo ?? fallbackPhoto}
                alt={a.name}
                fill
                priority
                sizes="400px"
                className="object-contain"
              />

              <span className="absolute left-3 top-3 rounded-full bg-magenta/90 px-4 py-1.5 font-body text-[9px] lg:text-[10px] tracking-[0.3em] text-white shadow-[0_0_24px_rgba(255,0,128,0.6)]">
                {a.category.toUpperCase()}
              </span>
            </div>

            <div className="t-item mx-auto w-full max-w-[400px]">
              <div className="font-body text-[9px] lg:text-[10px] tracking-[0.35em] text-[#F5EAD8]/60">
                PASS ID
              </div>
              <div className="font-pricedown text-2xl lg:text-4xl tracking-wider text-[#F5EAD8]">
                {a.passId}
              </div>
            </div>
          </div>

          {/* DETAILS */}
          <div className="relative flex min-h-0 min-w-0 flex-col justify-center gap-4 px-6 py-6 lg:gap-5 lg:px-11 lg:py-8">
            <div>
              <div className="t-item flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 font-body text-[10px] lg:text-[11px] tracking-[0.35em] text-[#F5EAD8]/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-magenta shadow-[0_0_10px_rgba(255,0,128,0.9)]" />
                  {a.occasion.toUpperCase()}
                </span>
                <div className="relative">
                  <Image
                    src={logo}
                    alt={a.event}
                    priority
                    className="pointer-events-none absolute -top-4 -right-5 h-30 w-auto max-w-none select-none object-contain brightness-0 invert opacity-5 lg:h-48"
                  />
                </div>
              </div>

              <h1 className="t-item mt-4 font-pricedown text-[clamp(2.3rem,4.8vw,4.5rem)] leading-[0.92] text-[#F5EAD8] text-balance">
                {a.name.toUpperCase()}
              </h1>

              <p className="t-item mt-3 font-display text-sm lg:text-lg uppercase tracking-wide text-[#F5EAD8]/90">
                {a.designation}
                <span className="text-magenta"> @ </span>
                {a.company}
              </p>

              <p className="t-item mt-1.5 font-body text-xs lg:text-base italic text-[#F5EAD8]/55">
                “{a.tagline}”
              </p>
            </div>

            <div className="t-item h-px w-full bg-gradient-to-r from-magenta/60 via-white/25 to-transparent" />

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <Tile label="BATCH" value={a.batch} />
              <Tile label="DATES" value={a.dates} />
              <Tile label="ZONE" value={a.zone} />
              <Tile label="VENUE" value={a.venue} className="col-span-2" />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {a.perks.map((p) => (
                  <span
                    key={p}
                    className="t-item rounded-full bg-white/10 px-3.5 py-2 font-body text-[10px] lg:text-[11px] tracking-[0.15em] text-[#F5EAD8] shadow-[0_6px_18px_rgba(0,0,0,0.35)]"
                  >
                    ✦ {p}
                  </span>
                ))}
              </div>

              <span className="t-item flex items-center gap-2 font-body text-[10px] lg:text-[11px] tracking-[0.3em] text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
                ACCESS GRANTED
              </span>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
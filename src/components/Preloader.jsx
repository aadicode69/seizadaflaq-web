"use client";

import { useCallback, useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const TITLE = "seize da flaq";
  
const TEXT_CLASS =
  "font-pricedown lowercase text-[16vw] leading-none tracking-tight " +
  "xs:text-[15vw] sm:text-[13vw] md:text-[11vw] lg:text-[9vw]";

const LIQUID = "#F3E9D5";
const LIQUID_HILITE = "#FFFBF2";
const BG = "#08050D";

function waveGeometry(bbox, levelFrac) {
  const pad = bbox.width * 0.045;
  const startX = bbox.x - pad;
  const fullWidth = bbox.width + pad * 2;
  const topY = bbox.y - pad;
  const bottomY = bbox.y + bbox.height + pad;
  const totalHeight = bottomY - topY;
  const clamped = Math.min(Math.max(levelFrac, 0), 1);
  const surfaceY = bottomY - totalHeight * clamped;
  return { startX, fullWidth, topY, bottomY, surfaceY, clampedLevel: clamped };
}

function smoothPath(points) {
  if (!points.length) return "";
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)} `;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midX = (prev.x + curr.x) / 2;
    const midY = (prev.y + curr.y) / 2;
    d += `Q ${prev.x.toFixed(2)} ${prev.y.toFixed(2)} ${midX.toFixed(2)} ${midY.toFixed(2)} `;
  }
  const last = points[points.length - 1];
  d += `L ${last.x.toFixed(2)} ${last.y.toFixed(2)} `;
  return d;
}

const SEGMENTS = 22;

export default function Preloader({ progress, onComplete }) {
  const rootRef = useRef(null);
  const typographyRef = useRef(null);
  const measureRef = useRef(null);
  const liquidGlowRef = useRef(null);
  const liquidFillRef = useRef(null);
  const liquidHiliteRef = useRef(null);
  const srTextRef = useRef(null);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  
  const state = useRef({
    bbox: null,
    level: 0,
    target: 0,
    phase: 0,
    reducedMotion: false,
  });

  const tickFnRef = useRef(null);
  const demoTweenRef = useRef(null);
  const exitStartedRef = useRef(false);
  const readyRef = useRef(false);

  const syncPaths = useCallback(() => {
    const st = state.current;
    if (!st.bbox) return;

    const { startX, fullWidth, bottomY, surfaceY, clampedLevel } = waveGeometry(
      st.bbox,
      st.level
    );

    const taper = Math.sin(Math.PI * clampedLevel); // 0 at empty/full, peaks mid-fill
    const baseAmp = Math.max(st.bbox.height * 0.014, 1.5);
    const amp = st.reducedMotion ? 0 : baseAmp * (0.12 + 0.88 * taper);

    const points = [];
    for (let i = 0; i <= SEGMENTS; i++) {
      const x = startX + (fullWidth * i) / SEGMENTS;
      const y =
        surfaceY +
        amp * Math.sin(x / (fullWidth * 0.3) + st.phase) +
        amp * 0.4 * Math.sin(x / (fullWidth * 0.13) - st.phase * 1.7);
      points.push({ x, y });
    }

    const wave = smoothPath(points);
    const fillPath =
      wave +
      `L ${(startX + fullWidth).toFixed(2)} ${bottomY.toFixed(2)} ` +
      `L ${startX.toFixed(2)} ${bottomY.toFixed(2)} Z`;

    if (liquidFillRef.current) liquidFillRef.current.setAttribute("d", fillPath);
    if (liquidGlowRef.current) liquidGlowRef.current.setAttribute("d", fillPath);
    if (liquidHiliteRef.current) liquidHiliteRef.current.setAttribute("d", wave.trim());

    if (srTextRef.current) {
      srTextRef.current.textContent = `Loading ${Math.round(clampedLevel * 100)}%`;
    }
  }, []);

  const measure = useCallback(() => {
    if (!measureRef.current) return;
    try {
      const box = measureRef.current.getBBox();
      if (box.width && box.height) {
        state.current.bbox = box;
        syncPaths();
      }
    } catch {
    }
  }, [syncPaths]);

  const startExit = useCallback(() => {
    if (exitStartedRef.current) return;
    exitStartedRef.current = true;

    gsap.set(rootRef.current, { filter: "brightness(1) contrast(1)" });

    const tl = gsap.timeline({
      delay: 0.5,
      onComplete: () => onCompleteRef.current?.(),
    });

    tl.to(
      typographyRef.current,
      { scale: 1.045, duration: 0.55, ease: "power2.out", transformOrigin: "50% 50%" },
      0
    )
      .to(
        rootRef.current,
        { filter: "brightness(1.18) contrast(1.08)", duration: 0.5, ease: "power2.out" },
        0
      )
      .to(
        rootRef.current,
        { opacity: 0, duration: 0.7, ease: "power2.inOut" },
        "+=0.12"
      )
      .set(rootRef.current, { visibility: "hidden" });
  }, []);

  useGSAP(
    () => {
      let cancelled = false;
      state.current.reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      gsap.set(rootRef.current, { opacity: 0 });
      gsap.set(typographyRef.current, { transformOrigin: "50% 50%" });

      const begin = () => {
        if (cancelled) return;
        measure();
        readyRef.current = true;
        gsap.to(rootRef.current, { opacity: 1, duration: 0.5, ease: "sine.out" });
      };

      if (typeof document !== "undefined" && document.fonts?.ready) {
        document.fonts.ready.then(begin);
      } else {
        begin();
      }
      const tick = (_time, deltaMS) => {
        if (!readyRef.current) return;
        const st = state.current;
        const dt = Math.min(deltaMS / 1000, 0.05);

        st.phase += dt * (st.reducedMotion ? 0.06 : 0.55);

        const diff = st.target - st.level;
        if (Math.abs(diff) > 0.0004) {
          st.level += diff * (1 - Math.exp(-dt * 3.2));
        } else {
          st.level = st.target;
        }

        syncPaths();

        if (st.target >= 0.999 && st.level >= 0.996) {
          startExit();
        }
      };
      tickFnRef.current = tick;
      gsap.ticker.add(tick);

      const ro =
        typeof ResizeObserver !== "undefined"
          ? new ResizeObserver(() => measure())
          : null;
      if (ro && rootRef.current) ro.observe(rootRef.current);

      return () => {
        cancelled = true;
        if (tickFnRef.current) gsap.ticker.remove(tickFnRef.current);
        demoTweenRef.current?.kill();
        ro?.disconnect();
      };
    },
    { scope: rootRef }
  );

  useEffect(() => {
    if (typeof progress === "number") {
      demoTweenRef.current?.kill();
      state.current.target = Math.min(Math.max(progress, 0), 100) / 100;
      return;
    }

    const driver = { v: 0 };
    demoTweenRef.current = gsap.to(driver, {
      v: 100,
      duration: 3.4,
      ease: "power1.inOut",
      onUpdate: () => {
        state.current.target = driver.v / 100;
      },
    });

    return () => demoTweenRef.current?.kill();
  }, [progress]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: BG }}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Loading"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 55%, transparent 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      <span ref={srTextRef} className="sr-only" aria-live="polite">
        Loading 0%
      </span>

      <svg
        ref={typographyRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <mask id="preloader-glyph-mask" maskUnits="userSpaceOnUse">
            <text
              ref={measureRef}
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="central"
              className={TEXT_CLASS}
              fill="#fff"
            >
              {TITLE}
            </text>
          </mask>

          <filter id="preloader-liquid-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          className={TEXT_CLASS}
          fill="none"
          stroke={LIQUID}
          strokeOpacity="0.28"
          strokeWidth="1"
        >
          {TITLE}
        </text>
        <g mask="url(#preloader-glyph-mask)">
          <path ref={liquidGlowRef} fill={LIQUID} opacity="0.35" filter="url(#preloader-liquid-blur)" />
          <path ref={liquidFillRef} fill={LIQUID} />

          <path
            ref={liquidHiliteRef}
            fill="none"
            stroke={LIQUID_HILITE}
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
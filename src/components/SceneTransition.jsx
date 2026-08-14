"use client";

import Image from "next/image";
import { forwardRef } from "react";
import { eventData } from "@/data/eventData";

/**
 * SceneTransition is the shared full-screen frame every scene renders into:
 * a background image layer (ref'd so its scene can zoom/parallax it), the
 * vignette + grain chrome, and optional corner HUD brackets with a stage
 * readout. The actual cross-scene wipe timeline lives in
 * animations/sceneTransitions.js and is orchestrated by Experience.jsx —
 * this component only supplies the consistent visual frame each scene sits
 * inside.
 */
const SceneTransition = forwardRef(function SceneTransition(
  { bgImage, bgAlt = "", bgRef, priority = false, showHud = true, stage, label, children, className = "" },
  ref
) {
  return (
    <section
      ref={ref}
      className={`absolute inset-0 h-[100svh] w-full overflow-hidden invisible opacity-0 ${className}`}
    >
      {bgImage && (
        <div ref={bgRef} className="absolute inset-0 will-change-transform">
          <Image
            src={bgImage}
            alt={bgAlt}
            fill
            priority={priority}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
      <div className="grain" />
      <div className="vignette" />

      {showHud && (
        <>
          <span className="hud-corner top-5 left-5 border-t border-l" />
          <span className="hud-corner top-5 right-5 border-t border-r" />
          <span className="hud-corner bottom-5 left-5 border-b border-l" />
          <span className="hud-corner bottom-5 right-5 border-b border-r" />
          <div className="absolute top-6 left-6 sm:top-8 sm:left-8 font-mono-ui text-[10px] tracking-[0.25em] text-sand-dim">
            <p>{eventData.name}</p>
            <p className="text-cyan/70">{eventData.dates.start.slice(0, 4)}</p>
          </div>
          {stage && (
            <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 font-mono-ui text-[10px] tracking-[0.25em] text-sand-dim">
              <p>
                STAGE <span className="text-sand">{stage}</span>
              </p>
              {label && <p className="text-cyan/70">{label}</p>}
            </div>
          )}
        </>
      )}

      <div className="relative z-10 h-full w-full">{children}</div>
    </section>
  );
});

export default SceneTransition;

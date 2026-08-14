"use client";

import { scenes } from "@/data/eventData";

export default function Navigation({ activeIndex, onSelect, isAnimating }) {
  return (
    <nav
      className="fixed right-5 sm:right-8 top-1/2 -translate-y-1/2 z-40 flex flex-col items-end gap-4 select-none"
      aria-label="Scene navigation"
    >
      {scenes.map((scene, i) => {
        const isActive = i === activeIndex;
        return (
          <button
            key={scene.id}
            type="button"
            disabled={isAnimating}
            onClick={() => onSelect(i)}
            className="group flex items-center gap-3 disabled:cursor-wait"
            aria-current={isActive}
            aria-label={`Go to scene ${i + 1}: ${scene.label}`}
          >
            <span
              className={`hidden sm:block font-mono-ui text-[10px] tracking-[0.2em] uppercase transition-all duration-300 ${
                isActive ? "text-sand opacity-100 translate-x-0" : "text-sand-dim opacity-0 translate-x-2 group-hover:opacity-60"
              }`}
            >
              {scene.label}
            </span>
            <span className="relative flex items-center justify-center w-6 h-6">
              <span
                className={`font-mono-ui text-[11px] tabular-nums transition-colors duration-300 ${
                  isActive ? "text-cyan" : "text-sand-dim group-hover:text-sand"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </span>
            <span
              className={`h-px transition-all duration-300 ${
                isActive ? "w-8 bg-green-500" : "w-4 bg-sand/30 group-hover:w-6 group-hover:bg-sand/60"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}

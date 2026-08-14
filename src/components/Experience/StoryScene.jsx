"use client";

import { forwardRef, useRef } from "react";
import { useGSAP } from "@gsap/react";
import SceneTransition from "@/components/SceneTransition";
import { eventData } from "@/data/eventData";
import { animateExperienceIn } from "@/animations/introAnimations";
import { attachPointerParallax } from "@/animations/sharedAnimations";
import beach from "@/img/seaside.webp";

const StoryScene = forwardRef(function StoryScene({ isActive }, ref) {
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const eyebrowRef = useRef(null);
  const lineRefs = useRef([]);

  useGSAP(() => {
    if (!isActive) return undefined;

    const tl = animateExperienceIn({
      bg: bgRef.current,
      eyebrow: eyebrowRef.current,
      lineEls: lineRefs.current,
    });

    const detachParallax = attachPointerParallax(containerRef.current, bgRef.current, 14);

    return () => {
      tl.kill();
      detachParallax();
    };
  }, [isActive]);

  return (
    <SceneTransition ref={ref} bgImage={beach} bgAlt="" bgRef={bgRef} showHud={false}>
      <div ref={containerRef} className="flex h-full w-full items-center px-6 sm:px-12 lg:px-20 bg-ink/55 backdrop-blur-sm">
        <div className="max-w-3xl">
          <div className="flex flex-col gap-2">
            {eventData.story.lines.map((line, i) => (
              <p
                key={i}
                ref={(el) => (lineRefs.current[i] = el)}
                className="font-display text-[8vw] sm:text-4xl lg:text-5xl leading-[1.1] text-sand"
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </SceneTransition>
  );
});

export default StoryScene;

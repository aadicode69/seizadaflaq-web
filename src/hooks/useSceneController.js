"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const WHEEL_THRESHOLD = 45;
const SWIPE_THRESHOLD = 60;
const COOLDOWN_MS = 1400; // safety net only; must outlast the 1s transition

/**
 * Drives which full-screen scene is active. Converts wheel / touch / keyboard
 * input into discrete "go to next / previous scene" intents, and exposes an
 * `isAnimating` lock so only one transition can run at a time.
 */
export function useSceneController(sceneCount, enabled = true) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const isAnimatingRef = useRef(false);
  const [isAnimating, setIsAnimatingState] = useState(false);
  const cooldownRef = useRef(null);
  const wheelAccumRef = useRef(0);
  const touchStartYRef = useRef(null);

  const setIsAnimating = useCallback((value) => {
    isAnimatingRef.current = value;
    setIsAnimatingState(value);
  }, []);

  const goTo = useCallback(
    (nextIndex, dir) => {
      if (!enabled || isAnimatingRef.current) return;
      if (nextIndex < 0 || nextIndex >= sceneCount) return;
      setDirection(dir);
      setIsAnimating(true);
      setActiveIndex(nextIndex);
      window.clearTimeout(cooldownRef.current);
      cooldownRef.current = window.setTimeout(() => {
        setIsAnimating(false);
      }, COOLDOWN_MS);
    },
    [sceneCount, enabled, setIsAnimating]
  );

  const next = useCallback(() => {
    goTo(activeIndex + 1, 1);
  }, [activeIndex, goTo]);

  const prev = useCallback(() => {
    goTo(activeIndex - 1, -1);
  }, [activeIndex, goTo]);

  // Called by the transition system once the GSAP timeline actually finishes,
  // so the lock releases as soon as it's visually safe rather than only on
  // the cooldown timer (the timer is a safety net for interrupted input).
  const releaseLock = useCallback(() => {
    window.clearTimeout(cooldownRef.current);
    setIsAnimating(false);
  }, [setIsAnimating]);

  useEffect(() => {
    const handleWheel = (event) => {
      event.preventDefault();
      if (isAnimatingRef.current) return;
      wheelAccumRef.current += event.deltaY;
      if (Math.abs(wheelAccumRef.current) < WHEEL_THRESHOLD) return;
      const dir = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      dir > 0 ? next() : prev();
    };

    const handleKeyDown = (event) => {
      if (["ArrowDown", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        next();
      } else if (["ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        prev();
      }
    };

    const handleTouchStart = (event) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const handleTouchEnd = (event) => {
      if (touchStartYRef.current === null) return;
      const endY = event.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const delta = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(delta) < SWIPE_THRESHOLD) return;
      delta > 0 ? next() : prev();
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.clearTimeout(cooldownRef.current);
    };
  }, [next, prev]);

  return { activeIndex, direction, isAnimating, goTo, next, prev, releaseLock };
}

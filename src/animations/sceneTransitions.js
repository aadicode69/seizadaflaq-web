import gsap from "gsap";

/**
 * Cover-slide transition: the incoming scene enters as a fully opaque
 * panel and slides horizontally over the outgoing scene, covering it
 * completely — like one card being placed on top of another. The
 * outgoing scene stays static underneath; direction controls which side
 * the incoming scene slides in from.
 *
 * @param {Object} opts
 * @param {HTMLElement} opts.outgoingEl
 * @param {HTMLElement} opts.incomingEl
 * @param {1|-1} opts.direction - 1 = incoming slides in from the right, -1 = from the left
 * @param {boolean} opts.reduced - prefers-reduced-motion: reduce → simple crossfade instead
 * @param {() => void} opts.onComplete
 */
export function runSceneTransition({ outgoingEl, incomingEl, direction, reduced, onComplete }) {
  const tl = gsap.timeline({
    defaults: { ease: "power4.inOut" },
    onComplete,
  });

  if (!outgoingEl) {
    gsap.set(incomingEl, { autoAlpha: 1, x: "0%" });
    tl.call(() => onComplete?.());
    return tl;
  }

  if (reduced) {
    tl.set(incomingEl, { autoAlpha: 0, x: "0%", zIndex: 2 });
    tl.to(outgoingEl, { autoAlpha: 0, duration: 0.35 }, 0);
    tl.to(incomingEl, { autoAlpha: 1, duration: 0.35 }, 0);
    tl.set(outgoingEl, { zIndex: 0 });
    return tl;
  }

  const enterFrom = direction > 0 ? "100%" : "-100%";

  gsap.set(incomingEl, { autoAlpha: 1, zIndex: 2, x: enterFrom });
  gsap.set(outgoingEl, { zIndex: 1, x: "0%" });

  tl.to(incomingEl, { x: "0%", duration: 1 }, 0).set(outgoingEl, {
    autoAlpha: 0,
    zIndex: 0,
  });

  return tl;
}
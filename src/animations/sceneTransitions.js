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
    defaults: { ease: "power3.inOut" },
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

  const exitTo = direction > 0 ? "-30%" : "30%";

  gsap.set(incomingEl, { autoAlpha: 1, zIndex: 2, x: enterFrom, willChange: "transform" });
  gsap.set(outgoingEl, { zIndex: 1, x: "0%", willChange: "transform" });

  // Outgoing drifts back (parallax); transform only so it stays on the GPU.
  tl.to(incomingEl, { x: "0%", duration: 1 }, 0)
    .to(outgoingEl, { x: exitTo, duration: 1 }, 0)
    .set(outgoingEl, { visibility: "hidden", zIndex: 0, x: "0%", clearProps: "willChange" })
    .set(incomingEl, { clearProps: "willChange" });

  return tl;
}
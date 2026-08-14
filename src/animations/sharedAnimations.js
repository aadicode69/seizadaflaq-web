import gsap from "gsap";

/**
 * Wraps every character of a text node in a span with a clipped overflow
 * parent, so it can be animated in like GSAP SplitText without the paid
 * plugin. Returns the created char spans. Idempotent-safe: call once per
 * mount, clean up via the returned `revert()`.
 */
export function splitChars(el) {
  if (!el || el.dataset.split === "true") {
    return { chars: Array.from(el?.querySelectorAll(".char-inner") ?? []), revert: () => {} };
  }
  const text = el.textContent;
  el.textContent = "";
  el.dataset.split = "true";

  const words = text.split(/(\s+)/);
  const chars = [];

  words.forEach((word) => {
    if (word.trim() === "") {
      el.appendChild(document.createTextNode(word));
      return;
    }
    const wordSpan = document.createElement("span");
    wordSpan.className = "inline-block whitespace-nowrap";
    Array.from(word).forEach((char) => {
      const clip = document.createElement("span");
      clip.className = "inline-block overflow-hidden align-bottom";
      const inner = document.createElement("span");
      inner.className = "char-inner inline-block will-change-transform";
      inner.textContent = char;
      clip.appendChild(inner);
      wordSpan.appendChild(clip);
      chars.push(inner);
    });
    el.appendChild(wordSpan);
  });

  const revert = () => {
    el.textContent = text;
    delete el.dataset.split;
  };

  return { chars, revert };
}

/** Standard "reveal from below with blur" entrance for a batch of chars. */
export function revealChars(chars, { delay = 0, stagger = 0.022 } = {}) {
  return gsap.fromTo(
    chars,
    { yPercent: 115, opacity: 0, filter: "blur(6px)" },
    {
      yPercent: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 0.9,
      ease: "power4.out",
      stagger,
      delay,
    }
  );
}

/** Attaches a subtle magnetic-follow effect to a CTA element (desktop only). */
export function attachMagnetic(el, strength = 0.35) {
  if (!el || window.matchMedia("(pointer: coarse)").matches) return () => {};

  const handleMove = (event) => {
    const rect = el.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    gsap.to(el, {
      x: relX * strength,
      y: relY * strength,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  const handleLeave = () => {
    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
  };

  el.addEventListener("mousemove", handleMove);
  el.addEventListener("mouseleave", handleLeave);

  return () => {
    el.removeEventListener("mousemove", handleMove);
    el.removeEventListener("mouseleave", handleLeave);
  };
}

/** Parallax a layer against pointer position within a bounding container. */
export function attachPointerParallax(containerEl, layerEl, strength = 20) {
  if (!containerEl || !layerEl || window.matchMedia("(pointer: coarse)").matches) {
    return () => {};
  }

  const handleMove = (event) => {
    const rect = containerEl.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    gsap.to(layerEl, {
      x: px * strength,
      y: py * strength,
      duration: 1.1,
      ease: "power3.out",
    });
  };

  containerEl.addEventListener("mousemove", handleMove);
  return () => containerEl.removeEventListener("mousemove", handleMove);
}

/** Slow continuous background zoom, meant to run once per scene mount. */
export function slowZoom(el, { from = 1, to = 1.08, duration = 10 } = {}) {
  if (!el) return null;
  return gsap.fromTo(el, { scale: from }, { scale: to, duration, ease: "none" });
}

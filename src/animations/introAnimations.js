import gsap from "gsap";
import { revealChars } from "./sharedAnimations";

// ── SCREEN 00 — SIGNAL (intro/hero) ─────────────────────────────────────
export function animateIntroIn(refs) {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  const { bg, gradient, palms, hudTop, chars, subtitle, cta, nav } = refs;

  if (bg) tl.fromTo(bg, { scale: 1.18 }, { scale: 1.08, duration: 2.4, ease: "power2.out" }, 0);
  if (gradient) tl.fromTo(gradient, { opacity: 0 }, { opacity: 1, duration: 1.1 }, 0.1);
  if (palms) tl.fromTo(palms, { yPercent: 6, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.3 }, 0.2);
  if (hudTop) tl.fromTo(hudTop, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.7 }, 0.35);
  if (chars?.length) tl.add(revealChars(chars, { stagger: 0.028 }), 0.45);
  if (subtitle) tl.fromTo(subtitle, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.9 }, 0.95);
  if (cta) tl.fromTo(cta, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7 }, 1.15);
  if (nav) tl.fromTo(nav, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.3);

  return tl;
}

export function animateIntroOut(refs) {
  const { root } = refs;
  return gsap.to(root, { opacity: 1, duration: 0.01 }); // container fade handled by scene transition
}

// ── SCREEN 01 — DOSSIER (about/event info) ──────────────────────────────
export function animateAboutIn(refs) {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  const { eyebrow, headingLines, body, statRows, image } = refs;

  if (eyebrow) tl.fromTo(eyebrow, { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.6 }, 0);
  if (headingLines?.length) {
    tl.fromTo(
      headingLines,
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power4.out" },
      0.1
    );
  }
  if (image) tl.fromTo(image, { clipPath: "inset(0% 0% 100% 0%)", scale: 1.15 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.3, ease: "power4.out" }, 0.2);
  if (body) tl.fromTo(body, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8 }, 0.55);
  if (statRows?.length) {
    tl.fromTo(
      statRows,
      { opacity: 0, x: -14 },
      { opacity: 1, x: 0, duration: 0.6, stagger: 0.08 },
      0.7
    );
  }

  return tl;
}

// ── SCREEN 02 — OBJECTIVES (highlights) ─────────────────────────────────
export function animateHighlightsIn(refs) {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  const { eyebrow, cards } = refs;

  if (eyebrow) tl.fromTo(eyebrow, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.6 }, 0);
  if (cards?.length) {
    tl.fromTo(
      cards,
      { opacity: 0, y: 60, scale: 0.94, filter: "blur(10px)", rotate: -1.5 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        rotate: 0,
        duration: 1,
        stagger: 0.11,
        ease: "power4.out",
      },
      0.15
    );
  }

  return tl;
}

// ── SCREEN 03 — TRANSMISSION (story) ─────────────────────────────────────
export function animateExperienceIn(refs) {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  const { bg, eyebrow, lineEls } = refs;

  if (bg) tl.fromTo(bg, { scale: 1.14, filter: "blur(4px)" }, { scale: 1.05, filter: "blur(0px)", duration: 1.6 }, 0);
  if (eyebrow) tl.fromTo(eyebrow, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.2);
  if (lineEls?.length) {
    lineEls.forEach((line, i) => {
      tl.fromTo(
        line,
        { opacity: 0, y: 30, filter: "blur(8px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9 },
        0.35 + i * 0.35
      );
    });
  }

  return tl;
}

export function animateExperienceOut() {
  return gsap.timeline();
}

// ── SCREEN 04 — UPLINK (final CTA) ───────────────────────────────────────
export function animateFinalIn(refs) {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  const { headingLines, sub, button, meta, socials } = refs;

  if (headingLines?.length) {
    tl.fromTo(
      headingLines,
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power4.out" },
      0
    );
  }
  if (sub) tl.fromTo(sub, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7 }, 0.4);
  if (button) tl.fromTo(button, { opacity: 0, y: 20, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "back.out(1.6)" }, 0.55);
  if (meta) tl.fromTo(meta, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.7);
  if (socials?.length) tl.fromTo(socials, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06 }, 0.8);

  return tl;
}

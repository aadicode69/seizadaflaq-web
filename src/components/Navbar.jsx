"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import RegisterModal from "./RegistrationModal";
import { eventData, scenes } from "@/data/eventData";
import navBg from "@/img/portrait.webp";

export default function Navbar({ activeIndex, onNavigate, isAnimating }) {
  const [panelOpen, setPanelOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  const panelRef = useRef(null);
  const overlayRef = useRef(null);
  const menuButtonRef = useRef(null);
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    if (!panelRef.current) return;

    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const overlay = overlayRef.current;
      const button = menuButtonRef.current;

      const headerItems =
        headerRef.current?.querySelectorAll("[data-header-item]");

      const navItems = navRef.current?.querySelectorAll("[data-nav-item]");

      const footerItems =
        footerRef.current?.querySelectorAll("[data-footer-item]");

      if (panelOpen) {
        gsap.set(panel, {
          xPercent: 100,
          opacity: 0,
        });

        gsap.set(overlay, {
          opacity: 0,
        });

        gsap.set(headerItems, {
          opacity: 0,
          y: 18,
          filter: "blur(5px)",
        });

        gsap.set(navItems, {
          opacity: 0,
          x: 20,
          filter: "blur(4px)",
        });

        gsap.set(footerItems, {
          opacity: 0,
          y: 15,
        });

        const tl = gsap.timeline();

        tl.to(overlay, {
          opacity: 1,
          duration: 0.45,
          ease: "power2.out",
        });

        tl.to(
          panel,
          {
            xPercent: 0,
            opacity: 1,
            duration: 0.75,
            ease: "expo.out",
          },
          "-=0.3",
        );

        tl.to(
          headerItems,
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.35",
        );

        tl.to(
          navItems,
          {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            duration: 0.45,
            stagger: 0.06,
            ease: "power3.out",
          },
          "-=0.25",
        );

        tl.to(
          footerItems,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.2",
        );

        gsap.to(button, {
          rotate: 90,
          duration: 0.4,
          ease: "back.out(1.7)",
        });
      } else {
        const tl = gsap.timeline();

        tl.to([headerItems, navItems, footerItems], {
          opacity: 0,
          duration: 0.16,
          stagger: 0.015,
          ease: "power2.in",
        });

        tl.to(
          panel,
          {
            xPercent: 100,
            opacity: 0,
            duration: 0.42,
            ease: "power3.in",
          },
          "-=0.02",
        );

        tl.to(
          overlay,
          {
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
          },
          "-=0.25",
        );

        gsap.to(button, {
          rotate: 0,
          duration: 0.35,
          ease: "power3.out",
        });
      }
    });

    return () => ctx.revert();
  }, [panelOpen]);

  useEffect(() => {
    if (!panelOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") {
        setPanelOpen(false);
      }
    };

    const handleClick = (e) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target) &&
        !menuButtonRef.current?.contains(e.target)
      ) {
        setPanelOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);

    const id = window.setTimeout(() => {
      window.addEventListener("mousedown", handleClick);
    }, 0);

    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("mousedown", handleClick);
      window.clearTimeout(id);
    };
  }, [panelOpen]);

  const handleNavigate = (i) => {
    if (isAnimating || i === activeIndex) return;

    onNavigate(i, i > activeIndex ? 1 : -1);
    setPanelOpen(false);
  };

  return (
    <>
      <button
        ref={menuButtonRef}
        type="button"
        onClick={() => setPanelOpen((v) => !v)}
        aria-label={panelOpen ? "Close menu" : "Open menu"}
        aria-expanded={panelOpen}
        className="fixed right-5 top-5 z-70 grid h-12 w-12 place-items-center text-[#f5ead8]  transition-all duration-300  hover:text-[#F5EAD8] sm:right-6 sm:top-6"
      >
        {panelOpen ? (
          <X size={18} strokeWidth={1.7} />
        ) : (
          <Menu size={18} strokeWidth={1.7} />
        )}
      </button>

      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 bg-[#120914]/65 backdrop-blur-[2px]"
      />

      <aside
        ref={panelRef}
        className={`fixed right-0 top-0 z-60 flex h-svh w-77.5 flex-col overflow-hidden border-l border-[#f5ead8]/15 bg-[#130b15] shadow-[-25px_0_90px_rgba(8,3,12,0.6)] sm:w-85 ${
          panelOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="absolute inset-0">
          <img
            src={navBg.src}
            alt=""
            className="h-full w-full object-cover object-center opacity-[0.38]"
          />

          <div className="absolute inset-0 bg-linear-to-b from-[#170d1b]/65 via-[#180c17]/80 to-[#0d0710]/98" />
          <div className="absolute inset-0 bg-linear-to-l from-[#e5a08e]/6 via-transparent to-[#56c8c8]/4" />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(229,160,142,0.12),transparent_32%),radial-gradient(circle_at_10%_80%,rgba(86,200,200,0.08),transparent_30%)]" />

        <div
          ref={headerRef}
          className="relative z-10 border-b border-[#f5ead8]/10 px-6 pb-6 pt-8"
        >
          <p
            data-header-item
            className="font-pricedown text-[40px] lowercase leading-[0.76] tracking-[0.02em] text-[#f5ead8]"
          >
            {eventData.name}
          </p>

          <p
            data-header-item
            className="mt-4 font-display text-[9px] uppercase tracking-[0.18em] text-[#e5a08e]/75"
          >
            by Cyberonites Club
          </p>
        </div>

        <nav
          ref={navRef}
          className="relative z-10 flex flex-1 flex-col py-5"
          aria-label="Scenes"
        >
          {scenes.map((scene, i) => {
            const isActive = i === activeIndex;

            return (
              <button
                key={scene.id}
                type="button"
                disabled={isAnimating}
                onClick={() => handleNavigate(i)}
                data-nav-item
                className={`group relative flex w-full items-center gap-4 px-6 py-4 text-left transition-all duration-300 disabled:cursor-wait ${
                  isActive
                    ? "text-[#F5EAD8]"
                    : "text-[#f5ead8]/30 hover:bg-[#f5ead8]/[0.035] hover:text-[#F5EAD8]"
                }`}
              >
                <span
                  className={`absolute left-0 top-1/2 h-7 -translate-y-1/2 transition-all duration-300 ${
                    isActive
                      ? "w-0.5 bg-[#F5EAD8] shadow-[0_0_12px_rgba(86,200,200,0.8)]"
                      : "w-0"
                  }`}
                />

                <span
                  className={`font-mono-ui text-[9px] tabular-nums transition-colors duration-300 ${
                    isActive
                      ? "text-[#F5EAD8]"
                      : "text-[#f5ead8]/30 group-hover:text-[#F5EAD8]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="font-pricedown text-[23px] uppercase leading-none tracking-wide">
                  {scene.label}
                </span>

                <span
                  className={`ml-auto transition-all duration-300 ${
                    isActive
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-70"
                  }`}
                >
                  <ArrowUpRight size={14} strokeWidth={1.5} />
                </span>
              </button>
            );
          })}
        </nav>

        <div
          ref={footerRef}
          className="relative z-10 border-t border-[#f5ead8]/10 px-6 pb-7 pt-5"
        >
          <div className="flex w-full flex-col gap-3">
            <button
              data-footer-item
              type="button"
              onClick={() =>
                window.open(
                  eventData.nav.sponsor.href,
                  "_blank",
                  "noopener,noreferrer",
                )
              }
              className="group flex h-14.5 w-full items-center justify-between border border-[#f5ead8]/15 bg-[#160d17]/55 px-5 text-left backdrop-blur-md transition-all duration-300 hover:border-[#e5a08e]/50 hover:bg-[#e5a08e]/[0.07]"
            >
              <span className="font-pricedown text-[21px] lowercase tracking-[0.03em] text-[#f5ead8]">
                {eventData.nav.sponsor.label}
              </span>

              <span className="grid h-8 w-8 place-items-center text-[#f5ead8]/60 transition-all duration-300 group-hover:border-[#e5a08e]/60 group-hover:text-[#e5a08e]">
                <ArrowUpRight size={15} strokeWidth={1.6} />
              </span>
            </button>

            <button
              data-footer-item
              type="button"
              onClick={() => setRegisterOpen(true)}
              className="group relative flex h-19 w-full items-center justify-between overflow-hidden bg-[#f5ead8] px-5 text-left text-[#140b14] transition-all duration-300 hover:bg-[#f0d8cb]"
            >
              <span className="absolute inset-y-0 left-0 w-0 bg-[#e5a08e]/30 transition-all duration-500 group-hover:w-full" />

              <span className="relative">
                <span className="mt-1 block font-pricedown text-[27px] lowercase leading-none tracking-wide">
                  {eventData.nav.ctaLabel}
                </span>
              </span>

              <span className="relative grid h-9 w-9 place-items-center transition-all duration-300 group-hover:border-[#140b14]/40">
                <ArrowUpRight size={17} strokeWidth={1.7} />
              </span>
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#56c8c8]/60 to-transparent" />
      </aside>

      <RegisterModal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
      />
    </>
  );
}

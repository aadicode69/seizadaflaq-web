"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X, MapPin, ShieldAlert } from "lucide-react";
import { gsap } from "gsap";
import { eventData } from "@/data/eventData";
import banner from "@/img/portrait.webp";

export default function RegisterModal({ open, onClose }) {
  const cardRef = useRef(null);
  const contentRef = useRef(null);
  const scanRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    let handleMouseMove;
    let handleMouseLeave;

    const ctx = gsap.context(() => {
      const elements = contentRef.current?.querySelectorAll("[data-enter]");
      const image = cardRef.current?.querySelector("img");
      const button = contentRef.current?.querySelector("button");

      // Initial card state
      gsap.set(cardRef.current, {
        opacity: 0,
        y: 80,
        scale: 0.86,
        rotateX: 12,
        rotateY: -3,
        transformPerspective: 1200,
        filter: "blur(8px)",
      });

      // Initial content state
      gsap.set(elements, {
        opacity: 0,
        y: 25,
        filter: "blur(4px)",
      });

      // Initial image state
      if (image) {
        gsap.set(image, {
          scale: 1.18,
          x: -20,
        });
      }

      // =========================
      // CINEMATIC ENTRANCE
      // =========================

      const tl = gsap.timeline();

      tl.to(cardRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        rotateY: 0,
        filter: "blur(0px)",
        duration: 0.85,
        ease: "expo.out",
      });

      // Image cinematic reveal
      if (image) {
        tl.to(
          image,
          {
            scale: 1.05,
            x: 0,
            duration: 1.4,
            ease: "power3.out",
          },
          "-=0.75",
        );
      }

      // Content stagger
      tl.to(
        elements,
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.55,
          stagger: 0.09,
          ease: "power3.out",
        },
        "-=0.65",
      );

      // =========================
      // SCAN LINE
      // =========================

      gsap.to(scanRef.current, {
        yPercent: 180,
        duration: 2.8,
        repeat: -1,
        ease: "none",
      });

      // =========================
      // SUBTLE FLOATING
      // =========================

      gsap.to(cardRef.current, {
        y: -3,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
      });

      // =========================
      // BUTTON GLOW
      // =========================

      if (button) {
        gsap.to(button, {
          boxShadow: [
            "0 0 0px rgba(255,122,26,0)",
            "0 0 28px rgba(255,122,26,0.18)",
            "0 0 0px rgba(255,122,26,0)",
          ],
          duration: 2.2,
          repeat: -1,
          ease: "sine.inOut",
          delay: 1.2,
        });
      }

      // =========================
      // 3D MOUSE TILT
      // =========================

      handleMouseMove = (e) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = (x / rect.width - 0.5) * 5;
        const rotateX = (y / rect.height - 0.5) * -5;

        gsap.to(cardRef.current, {
          rotateX,
          rotateY,
          duration: 0.5,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      handleMouseLeave = () => {
        gsap.to(cardRef.current, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.7,
          ease: "power3.out",
        });
      };

      cardRef.current?.addEventListener("mousemove", handleMouseMove);

      cardRef.current?.addEventListener("mouseleave", handleMouseLeave);
    }, cardRef);

    // =========================
    // CLEANUP
    // =========================

    return () => {
      if (cardRef.current && handleMouseMove) {
        cardRef.current.removeEventListener("mousemove", handleMouseMove);
      }

      if (cardRef.current && handleMouseLeave) {
        cardRef.current.removeEventListener("mouseleave", handleMouseLeave);
      }

      ctx.revert();

      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleRegister = () => {
    window.open("https://unstop.com/p/seize-da-flaq-cyberonites-club-1724723", "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-black/85 px-4 py-6 backdrop-blur-md"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* cinematic backdrop details */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff7a1a]/10 blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:38px_38px]" />
      </div>

      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reg-title"
        className="relative w-full max-w-lg overflow-hidden border border-[#ff7a1a]/40 bg-[#090604] shadow-[0_35px_100px_-25px_rgba(255,122,26,0.5)] [transform-style:preserve-3d]"
      >
        <div className="absolute left-0 right-0 top-0 z-20 h-[3px] bg-gradient-to-r from-transparent via-[#ff7a1a] to-transparent" />

        {/* banner / wanted-poster header */}
        <div className="relative h-44 overflow-hidden sm:h-52">
          <Image
            src={banner}
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 100vw, 512px"
            className="scale-[1.08] object-cover opacity-55 grayscale-[15%]"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-[#090604]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090604]/60 via-transparent to-[#ff7a1a]/10" />

          {/* animated scan line */}
          <div
            ref={scanRef}
            className="pointer-events-none absolute left-0 top-[-55%] h-20 w-full bg-gradient-to-b from-transparent via-[#ff7a1a]/15 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center border border-white/10 bg-black/65 text-[#f7ece4]/70 backdrop-blur-md transition-all duration-200 hover:border-[#ff7a1a]/70 hover:bg-[#ff7a1a] hover:text-[#090604]"
          >
            <X size={16} strokeWidth={2.5} />
          </button>
        </div>

        {/* body */}
        <div
          ref={contentRef}
          className="relative px-6 pb-7 pt-1 sm:px-8 sm:pb-8"
        >
          <div className="absolute right-0 top-0 h-24 w-24 overflow-hidden opacity-70">
            <div className="absolute right-[-34px] top-[18px] w-36 rotate-45 bg-[#ff7a1a] py-1 text-center font-display text-[7px] font-bold tracking-[0.18em] text-black">
              READY
            </div>
          </div>

          <h2
            id="reg-title"
            data-enter
            className="mt-4 max-w-[430px] font-pricedown text-[clamp(42px,10vw,62px)] uppercase leading-[0.82] tracking-[0.015em] text-[#f7ece4]"
          >
            Register
            <span className="block text-[#ff7a1a]">Now</span>
          </h2>

          <p
            data-enter
            className="mt-5 max-w-md text-[14px] leading-relaxed text-[#f7ece4]/65"
          >
            Squad up and lock in your spot for{" "}
            <span className="font-semibold text-[#f7ece4]">
              {eventData.name}
            </span>
            . Registration happens on Unstop — you&apos;ll be redirected to
            complete the operation there.
          </p>

          {/* mission info */}
          <div
            data-enter
            className="mt-6 grid grid-cols-2 border-y border-white/10"
          >
            <div className="border-r border-white/10 py-4">
              <p className="font-display text-[8px] uppercase tracking-[0.2em] text-[#f7ece4]/35">
                STATUS
              </p>
              <p className="mt-1 font-pricedown text-lg uppercase text-[#ff7a1a]">
                Open
              </p>
            </div>

            <div className="py-4 pl-5">
              <p className="font-display text-[8px] uppercase tracking-[0.2em] text-[#f7ece4]/35">
                ACCESS
              </p>
              <p className="mt-1 font-pricedown text-lg uppercase text-[#f7ece4]">
                Unstop
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRegister}
            data-enter
            className="group relative mt-7 w-full overflow-hidden border border-[#ff7a1a] bg-[#ff7a1a] px-6 py-4 text-left text-[#090604] transition-all duration-200 hover:bg-[#ff9a3d] hover:shadow-[0_0_35px_rgba(255,122,26,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc061]"
          >
            <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-full" />

            <span className="relative flex items-center justify-between">
              <span>
                <span className="block font-display text-[8px] font-bold tracking-[0.1em] opacity-60">
                  ACCEPT THE MISSION
                </span>
                <span className="mt-0.5 block font-pricedown text-[23px] uppercase tracking-[0.04em]">
                  Register on Unstop
                </span>
              </span>
            </span>
          </button>
        </div>

        {/* bottom edge */}
        <div className="h-[3px] bg-gradient-to-r from-[#ff7a1a] via-[#ff9a3d] to-transparent" />
      </div>
    </div>
  );
}

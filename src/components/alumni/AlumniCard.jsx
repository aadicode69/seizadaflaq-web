"use client";

import Link from "next/link";
import Image from "next/image";

export default function AlumniCard({ alumnus, index }) {
  return (
    <li className="alumni-card list-none">
      <Link
        href={`/alumni/${alumnus.slug}`}
        aria-label={`Open ${alumnus.name}'s alumni pass`}
        className="group relative block transition-transform duration-300 hover:-translate-y-2"
      >
        {/* hover tooltip */}
        <span className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-[130%] whitespace-nowrap rounded-full bg-[#F5EAD8] px-4 py-1.5 font-body text-[10px] tracking-[0.3em] text-black opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:-translate-y-[160%] group-hover:opacity-100">
          ALUMNI
          <span className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1 rotate-45 bg-[#F5EAD8]" />
        </span>

        {/* glass frame */}
        <div className="relative overflow-hidden rounded-3xl bg-white/10 shadow-[0_18px_50px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-shadow duration-300 group-hover:shadow-[0_24px_60px_rgba(255,0,128,0.35)]">
          <Image
            src={alumnus.photo}
            alt={alumnus.name}
            unoptimized
            className="block h-auto w-full"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

          {/* index chip */}
          <span className="absolute left-3 top-3 rounded-full bg-white/15 px-3 py-1 font-body text-[10px] tracking-[0.25em] text-[#F5EAD8] backdrop-blur-md">
            #{String(index + 1).padStart(2, "0")}
          </span>

          {/* name + cta */}
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <h3 className="mt-1 font-pricedown text-2xl sm:text-3xl leading-[0.95] text-[#F5EAD8]">
              {alumnus.name.toUpperCase()}
            </h3>
            <div className="mt-2 flex items-center gap-2 font-body text-[10px] tracking-[0.2em] text-[#F5EAD8]/0 transition-all duration-300 group-hover:text-[#F5EAD8]/80">
              VIEW PASS <span aria-hidden>→</span>
            </div>
          </div>
        </div>
      </Link>
    </li>
  );
}
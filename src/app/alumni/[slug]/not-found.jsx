import Link from "next/link";
import Image from "next/image";
import bg from "@/img/seaside.webp";

export const metadata = { title: "Pass not found | SEIZE DA FLAQ" };

export default function AlumniNotFound() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-ink px-5">
      <Image
        src={bg}
        alt=""
        fill
        priority
        placeholder="blur"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/65 to-ink/95" />

      <section className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-white/10 text-center shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
        <div className="h-1.5 w-full bg-gradient-to-r from-magenta via-orange-400 to-yellow-300" />

        <div className="px-6 py-12 sm:px-12">
          <div className="font-body text-[10px] tracking-[0.4em] text-magenta">
            ERROR 404 · ACCESS DENIED
          </div>

          <h1 className="mt-4 font-pricedown text-6xl sm:text-7xl leading-[0.9] text-[#F5EAD8]">
            PASS NOT FOUND
          </h1>

          <p className="mx-auto mt-4 max-w-sm font-body text-sm text-[#F5EAD8]/70">
            This alumni pass doesn&apos;t exist, or the link is wrong. Check the
            URL or head back to the lineup.
          </p>

          <div className="my-8 border-t-2 border-dashed border-white/25" />

          <Link
            href="/"
            className="inline-block rounded-full bg-magenta/80 px-9 py-3 font-pricedown text-lg tracking-wider text-white shadow-[0_0_30px_rgba(255,0,128,0.5)] transition-all duration-300 hover:scale-105 hover:bg-magenta"
          >
            BACK TO ALUMNI
          </Link>
        </div>
      </section>
    </main>
  );
}
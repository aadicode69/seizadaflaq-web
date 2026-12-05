"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import nightlife from "@/img/nightlife.webp";
import sdf from "@/img/sdf.png";
// Expected shape: { teams: [{ rank: number, name: string }] }
import results from "./results.json";

/* ---------- Config ---------- */

const TOP_N = 10;
const PAGE_SIZE = 30;
const FINALE_DATE = "21st November";

// skyline chart heights (px)
const CHART_H = 230; // tallest bar (rank 1)
const MIN_H = 92; // shortest bar (rank 10)

/* ---------- Icons (inline, no extra dependency) ---------- */

function Icon({ className = "h-4 w-4", children }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}
const ChevronLeft = (p) => (
  <Icon {...p}>
    <path d="m15 18-6-6 6-6" />
  </Icon>
);
const ChevronRight = (p) => (
  <Icon {...p}>
    <path d="m9 18 6-6-6-6" />
  </Icon>
);
const ChevronDown = (p) => (
  <Icon {...p}>
    <path d="m6 9 6 6 6-6" />
  </Icon>
);
const SearchIcon = (p) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Icon>
);
const HomeIcon = (p) => (
  <Icon {...p}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
  </Icon>
);
const CrownIcon = (p) => (
  <Icon {...p}>
    <path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8Z" />
  </Icon>
);
const CalendarIcon = (p) => (
  <Icon {...p}>
    <rect x="3" y="4.5" width="18" height="16" rx="3" />
    <path d="M8 3v3M16 3v3M3 10h18" />
  </Icon>
);
const UsersIcon = (p) => (
  <Icon {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5" />
    <path d="M16 4.7a3.5 3.5 0 0 1 0 6.6M18 14.8c1.9.7 3.2 2.5 3.5 5.2" />
  </Icon>
);
const CheckIcon = (p) => (
  <Icon {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Icon>
);

/* ---------- Small pieces ---------- */

function Card({ className = "", children, ...props }) {
  return (
    <section
      {...props}
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] shadow-[0_24px_60px_-32px_rgba(0,0,0,0.9)] backdrop-blur-xl before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#F8C4D5]/50 before:to-transparent ${className}`}
    >
      {children}
    </section>
  );
}

function Chip({ icon, children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 font-display text-xs text-sand backdrop-blur-md">
      <span className="text-[#F8C4D5]">{icon}</span>
      {children}
    </span>
  );
}

function Label({ children }) {
  return (
    <p className="font-display text-[10px] uppercase tracking-[0.2em] text-sand-dim">
      {children}
    </p>
  );
}

/* ---------- Right: skyline chart (top 10) ---------- */

function Podium({ teams, selected, onSelect }) {
  const scope = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".bar", {
        height: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: { each: 0.07, from: "center" },
      });
    },
    { scope },
  );

  const top = teams.slice(0, TOP_N);
  const n = top.length;

  // "mountain" order: ...6, 4, 2, [1], 3, 5, 7... (keeps the 2-1-3 podium feel)
  const left = [];
  const right = [];
  top.slice(1).forEach((t, i) => (i % 2 === 0 ? left : right).push(t));
  const order = top.length ? [...left.reverse(), top[0], ...right] : [];

  const heightFor = (t) => {
    const idx = top.indexOf(t);
    return n > 1 ? CHART_H - (idx / (n - 1)) * (CHART_H - MIN_H) : CHART_H;
  };

  return (
    <Card aria-label="Top teams" className="p-4 sm:p-5">
      <div ref={scope}>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-pricedown text-2xl lowercase leading-none text-sand sm:text-3xl">
            Top {n}
          </h2>
          <Label>Leaderboard</Label>
        </div>

        {n === 0 ? (
          <p className="py-12 text-center font-display text-sm text-sand-dim">
            No teams to display yet.
          </p>
        ) : (
          <div className="relative mt-4">
            {/* graph gridlines */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:100%_25%]"
              style={{ height: CHART_H }}
            />

            <div
              className="relative flex items-end gap-1.5 sm:gap-2"
              style={{ height: CHART_H + 28 }}
            >
              {order.map((t) => {
                const isSel = selected?.rank === t.rank;
                const first = t.rank === 1;
                const podium = t.rank <= 3;
                return (
                  <button
                    key={t.rank}
                    type="button"
                    onClick={() => onSelect(t)}
                    aria-pressed={isSel}
                    aria-label={`${t.name}, rank ${t.rank}`}
                    className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end outline-none"
                  >
                    {first && (
                      <CrownIcon className="mb-1 h-5 w-5 text-[#F8C4D5] drop-shadow-[0_0_10px_rgba(248,196,213,0.8)]" />
                    )}
                    <span
                      className={`bar relative flex w-full flex-col items-center overflow-hidden rounded-t-xl border border-b-0 pb-2 pt-2 transition-[box-shadow,border-color] duration-300 ${
                        first
                          ? "border-[#F8C4D5]/60 bg-gradient-to-b from-[#F8C4D5]/50 via-[#F8C4D5]/15 to-[#F8C4D5]/[0.03]"
                          : podium
                            ? "border-[#F8C4D5]/30 bg-gradient-to-b from-[#F8C4D5]/25 via-[#F8C4D5]/8 to-white/[0.02]"
                            : "border-white/15 bg-gradient-to-b from-white/[0.16] via-white/[0.05] to-white/[0.02]"
                      } ${
                        isSel
                          ? "shadow-[0_0_30px_-4px_rgba(248,196,213,0.7)] ring-1 ring-[#F8C4D5]"
                          : "group-hover:border-[#F8C4D5]/60 group-focus-visible:ring-1 group-focus-visible:ring-cyan"
                      }`}
                      style={{ height: heightFor(t) }}
                    >
                      <span
                        className={`shrink-0 font-display font-semibold tabular-nums leading-none ${
                          podium ? "text-2xl sm:text-3xl" : "text-base sm:text-lg"
                        } ${isSel || first ? "text-[#F8C4D5]" : "text-sand"}`}
                      >
                        {t.rank}
                      </span>
                      <span
                        className={`mt-2.5 min-h-0 flex-1 truncate font-display text-xs [writing-mode:vertical-rl] sm:text-[13px] ${
                          isSel ? "text-[#F8C4D5]" : "text-sand/90"
                        }`}
                      >
                        {t.name}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* baseline */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#F8C4D5]/70 to-transparent" />
          </div>
        )}
      </div>
    </Card>
  );
}

/* ---------- Right: selected team ---------- */

function SelectedTeamPanel({ team, teams, onSelect }) {
  const idx = team ? teams.findIndex((t) => t.rank === team.rank) : -1;
  const prev = idx > 0 ? teams[idx - 1] : null;
  const next = idx >= 0 && idx < teams.length - 1 ? teams[idx + 1] : null;
  const hasMembers = Array.isArray(team?.members) && team.members.length > 0;

  return (
    <Card aria-live="polite" className="p-4 sm:p-5">
      <Label>Selected team</Label>

      {team ? (
        <>
          <div className="mt-3 flex items-center gap-3.5">
            <div className="flex h-14 min-w-[3.75rem] shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-[#F8C4D5] to-[#F0A9C0] px-3 text-[#493451] shadow-[0_8px_24px_-8px_rgba(248,196,213,0.7)]">
              <span className="font-display text-[8px] font-semibold uppercase tracking-[0.2em] opacity-70">
                Rank
              </span>
              <span className="font-display text-2xl font-semibold tabular-nums leading-none">
                {team.rank}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-lg font-normal text-sand">
                {team.name}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 font-display text-xs text-[#F8C4D5]">
                <CheckIcon className="h-3.5 w-3.5" />
                Qualified for the Grand Finale · {FINALE_DATE}
              </p>
            </div>
          </div>

          {hasMembers && (
            <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {team.members.map((u) => (
                <li
                  key={u}
                  className="truncate rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 font-mono-ui text-sm text-sand"
                >
                  @{u}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
            <button
              type="button"
              disabled={!prev}
              onClick={() => prev && onSelect(prev)}
              className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-left font-display text-xs text-sand transition-colors hover:border-[#F8C4D5]/50 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-cyan disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4 shrink-0 text-[#F8C4D5]" />
              <span className="min-w-0">
                <span className="block text-[10px] uppercase tracking-wider text-sand-dim">
                  Previous
                </span>
                <span className="block truncate">
                  {prev ? `${prev.rank} · ${prev.name}` : "—"}
                </span>
              </span>
            </button>
            <button
              type="button"
              disabled={!next}
              onClick={() => next && onSelect(next)}
              className="flex min-w-0 items-center justify-end gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-right font-display text-xs text-sand transition-colors hover:border-[#F8C4D5]/50 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-cyan disabled:cursor-not-allowed disabled:opacity-30"
            >
              <span className="min-w-0">
                <span className="block text-[10px] uppercase tracking-wider text-sand-dim">
                  Next
                </span>
                <span className="block truncate">
                  {next ? `${next.rank} · ${next.name}` : "—"}
                </span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#F8C4D5]" />
            </button>
          </div>
        </>
      ) : (
        <p className="mt-2 font-display text-sm text-sand-dim">
          Select a team from the list or the chart to view its details.
        </p>
      )}
    </Card>
  );
}

/* ---------- Left: team row ---------- */

function TeamRow({ team, selected, onSelect }) {
  const isSel = selected?.rank === team.rank;
  const isTop = team.rank <= TOP_N;
  const size = team.members?.length;

  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(team)}
        aria-pressed={isSel}
        className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-cyan ${
          isSel
            ? "border-[#F8C4D5]/50 bg-[#F8C4D5]/[0.12]"
            : "border-white/[0.07] bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.07]"
        }`}
      >
        <span
          className={`absolute inset-y-2 left-0 w-0.5 rounded-full bg-[#F8C4D5] transition-opacity ${
            isSel ? "opacity-100" : "opacity-0 group-hover:opacity-40"
          }`}
        />
        <span
          className={`w-9 shrink-0 text-right font-display text-base font-semibold tabular-nums ${
            isTop ? "text-[#F8C4D5]" : "text-sand/50"
          }`}
        >
          {team.rank}
        </span>
        <span className="min-w-0 flex-1 truncate font-display text-[15px] font-normal text-sand">
          {team.name}
        </span>
        {size ? (
          <span className="shrink-0 font-display text-xs text-sand-dim">
            {size} members
          </span>
        ) : null}
        <ChevronRight
          className={`h-4 w-4 shrink-0 transition-all ${
            isSel
              ? "translate-x-0 text-[#F8C4D5] opacity-100"
              : "-translate-x-1 text-sand-dim opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
          }`}
        />
      </button>
    </li>
  );
}

/* ---------- Page ---------- */

export default function PreScreeningResultsPage() {
  const teams = useMemo(
    () => [...(results.teams ?? [])].sort((a, b) => a.rank - b.rank),
    [],
  );
  const [selected, setSelected] = useState(teams[0] ?? null);
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return teams;
    return teams.filter(
      (t) => t.name.toLowerCase().includes(q) || String(t.rank) === q,
    );
  }, [teams, query]);

  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;

  return (
    // The page owns its scroll container, so it scrolls even if a parent
    // layout or global CSS locks body/html overflow.
    <main className="fixed inset-0 overflow-y-auto overflow-x-hidden bg-ink text-sand [scrollbar-color:rgba(248,196,213,0.35)_transparent] [scrollbar-width:thin]">
      {/* fixed backdrop */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <Image
          src={nightlife}
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-105 object-cover opacity-70 blur-[4px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/70 to-ink" />
        <div className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top_right,rgba(248,196,213,0.16),transparent_60%)]" />
        {/* event logo watermark: stuck to the top-right corner */}
        <Image
          src={sdf}
          alt=""
          priority
          sizes="(min-width: 640px) 320px, 180px"
          className="absolute right-0 -top-7 h-auto w-44 select-none opacity-[0.07] sm:-top-12 sm:w-80"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-10 pt-3 sm:px-8 sm:pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-display text-sm text-sand-dim transition-colors hover:text-sand"
        >
          <HomeIcon className="h-4 w-4" />
          Home
        </Link>

        {/* hero */}
        <header className="mt-3 sm:mt-4">
          <p className="inline-flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.22em] text-[#F8C4D5]">
            <span className="h-px w-6 bg-[#F8C4D5]/70" />
            Elimination Round complete
          </p>
          <h1 className="mt-3 bg-gradient-to-r from-sand via-[#F8C4D5] to-sand bg-clip-text font-pricedown text-5xl lowercase leading-[0.9] tracking-tight text-transparent sm:text-7xl">
            Pre-Screening Results
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Chip icon={<UsersIcon className="h-3.5 w-3.5" />}>
              {teams.length} teams shortlisted
            </Chip>
            <Chip icon={<CalendarIcon className="h-3.5 w-3.5" />}>
              Grand Finale · {FINALE_DATE}
            </Chip>
          </div>
        </header>

        {/* content */}
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          {/* LEFT: list (scrolls with the page) */}
          <section aria-label="Shortlisted teams">
            <div className="mb-2.5 flex items-end justify-between gap-3">
              <h2 className="font-pricedown text-2xl lowercase leading-none text-sand sm:text-3xl">
                Shortlisted teams
              </h2>
              <span className="font-display text-xs tabular-nums text-sand-dim">
                {filtered.length === teams.length
                  ? `${teams.length} teams`
                  : `${filtered.length} of ${teams.length}`}
              </span>
            </div>

            <label htmlFor="team-search" className="sr-only">
              Search teams by name or rank
            </label>
            <div className="relative mb-2.5">
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-sand-dim" />
              <input
                id="team-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisible(PAGE_SIZE);
                }}
                placeholder="Search by team name or rank"
                className="h-11 w-full rounded-2xl border border-white/10 bg-white/[0.04] pl-11 pr-4 font-display text-sm text-sand outline-none backdrop-blur-md transition-colors placeholder:text-sand-dim focus:border-[#F8C4D5]/60 focus:bg-white/[0.07]"
              />
            </div>

            {shown.length > 0 ? (
              <>
                <ul className="space-y-1.5">
                  {shown.map((t) => (
                    <TeamRow
                      key={t.rank}
                      team={t}
                      selected={selected}
                      onSelect={setSelected}
                    />
                  ))}
                </ul>

                {remaining > 0 && (
                  <button
                    type="button"
                    onClick={() => setVisible((v) => v + PAGE_SIZE)}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] py-2.5 font-display text-sm text-sand transition-colors hover:border-[#F8C4D5]/50 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-cyan"
                  >
                    Show {Math.min(PAGE_SIZE, remaining)} more
                    <span className="text-sand-dim">({remaining} left)</span>
                    <ChevronDown className="h-4 w-4 text-[#F8C4D5]" />
                  </button>
                )}
              </>
            ) : (
              <p className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-8 text-center font-display text-sm text-sand-dim">
                No teams match &ldquo;{query}&rdquo;.
              </p>
            )}
          </section>

          {/* RIGHT: selected team first, then the chart (stays in view while the list scrolls) */}
          <div className="order-first flex flex-col gap-4 lg:sticky lg:top-4 lg:order-none">
            <SelectedTeamPanel
              team={selected}
              teams={teams}
              onSelect={setSelected}
            />
            <Podium
              teams={teams}
              selected={selected}
              onSelect={setSelected}
            />
          </div>
        </div>

        <footer className="mt-10 border-t border-white/10 pt-4 font-display text-xs text-sand-dim">
          Results are final and based on Elimination Round performance.
        </footer>
      </div>
    </main>
  );
}
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { satquery, type StageStatus } from "@/content/satquery";
import { scrollToSection } from "@/lib/navigate";
import { prefersReducedMotion, trackScroll } from "@/lib/scroll";
import { Icon } from "../Icon";
import { ScrollScene } from "../motion/ScrollScene";
import { GeoField } from "./GeoField";

const PIN_QUERY = "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

type Stage = { id: string; label: string; render: () => ReactNode };

const stages: Stage[] = [
  { id: "problem", label: "Problem", render: () => <ProblemStage /> },
  { id: "pipeline", label: "How it works", render: () => <PipelineStage /> },
  { id: "build", label: "Architecture", render: () => <BuildStage /> },
  { id: "demo", label: "Live demo", render: () => <DemoStage /> },
];

/**
 * Stages B to E of the SatQuery story.
 *
 * Large screens: one short pinned sequence (CSS sticky; the page scrolls
 * normally and no input is intercepted). Each stage gets ~80% of a screen,
 * and the stage buttons jump straight to any of them.
 * Small screens, short windows and reduced motion: the same stages stack.
 * The live-project link is visible at all times in both layouts.
 */
export function SatQueryStory() {
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const total = stages.length;

  useEffect(() => {
    const query = window.matchMedia(PIN_QUERY);
    const apply = () => setPinned(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!pinned || !section.current) return;
    return trackScroll(
      section.current,
      "pin",
      (p) => {
        const scaled = p * total;
        const index = Math.min(total - 1, Math.floor(scaled));
        setActive(index);
        stage.current?.style.setProperty("--lp", Math.min(1, scaled - index).toFixed(4));
      },
      true,
    );
  }, [pinned, total]);

  const goTo = useCallback(
    (index: number) => {
      const el = section.current;
      if (!el) return;
      if (!pinned) {
        scrollToSection(`sq-${stages[index].id}`);
        return;
      }
      const top = el.getBoundingClientRect().top + window.scrollY;
      const span = el.offsetHeight - window.innerHeight;
      window.scrollTo({
        top: top + ((index + 0.35) / total) * span,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    },
    [pinned, total],
  );

  return (
    <section
      id="satquery-story"
      ref={section}
      aria-labelledby="satquery-title"
      className="on-ink relative scroll-mt-[-1.5rem] border-t border-ink-soft bg-ink text-paper"
      style={pinned ? { height: `${total * 80 + 40}svh` } : undefined}
    >
      <div
        ref={stage}
        className={
          pinned
            ? "sticky top-16 flex h-[calc(100svh-4rem)] flex-col overflow-hidden px-12 pt-6 pb-8"
            : "mx-auto max-w-[90rem] px-4 pt-16 pb-24 sm:px-8"
        }
      >
        {/* Sticky bar: where you are, and the way out to the real app */}
        <div className="mx-auto flex w-full max-w-[90rem] flex-wrap items-center justify-between gap-4 border-b border-ink-soft pb-4">
          <h2 id="satquery-title" className="semiwide text-lg font-bold tracking-tight">
            SatQuery AI <span className="font-normal text-mist">the project story</span>
          </h2>
          <div className="flex flex-wrap items-center gap-1">
            <nav aria-label="SatQuery story" className="hidden flex-wrap sm:flex">
              {stages.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={pinned && i === active ? "step" : undefined}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                    pinned && i === active ? "text-paper" : "text-mist hover:text-paper"
                  }`}
                >
                  {s.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-0.5 h-[2px] origin-left bg-accent-soft transition-transform duration-500 ${
                      pinned && i === active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              ))}
            </nav>
            <a
              href={satquery.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex items-center gap-2 bg-accent-soft px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-card"
            >
              View live project
              <Icon name="arrow-up-right" size={14} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        {pinned ? (
          <div className="relative mx-auto mt-6 w-full max-w-[90rem] flex-1">
            {stages.map((s, i) => (
              <div
                key={s.id}
                id={`sq-${s.id}`}
                className="story-panel absolute inset-0 flex items-center"
                data-state={i === active ? "active" : i < active ? "before" : "after"}
                inert={i !== active}
              >
                <div className="w-full">{s.render()}</div>
              </div>
            ))}
            <div aria-hidden="true" className="absolute right-0 -bottom-2 left-0 flex gap-2">
              {stages.map((s, i) => (
                <span key={s.id} className="h-[2px] flex-1 overflow-hidden bg-ink-soft">
                  <span
                    className="block h-full origin-left bg-accent-soft"
                    style={{ transform: `scaleX(${i < active ? 1 : i === active ? "var(--lp, 0)" : 0})` }}
                  />
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-12 space-y-24">
            {stages.map((s) => (
              <ScrollScene key={s.id} mode="enter" className="story-static">
                <div id={`sq-${s.id}`} className="rise scroll-mt-28">
                  {s.render()}
                </div>
              </ScrollScene>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stage B: the problem                                                */

function ProblemStage() {
  const { problem } = satquery;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-6">
        <p data-step="0" className="text-sm font-semibold text-accent-soft">The problem</p>
        <h3 data-step="1" className="scan wide mt-4 text-[clamp(2.1rem,4.2vw,4.25rem)] leading-[0.92] font-black tracking-[-0.04em] text-balance">
          {problem.title}
        </h3>
        <p data-step="2" className="mt-6 max-w-[56ch] text-lg leading-relaxed text-paper/80 text-pretty">
          {problem.body}
        </p>
      </div>
      <div className="lg:col-span-6">
        <ul data-step="3" className="grid grid-cols-2 gap-px bg-ink-soft">
          {problem.modalities.map((m, i) => (
            <li key={m.name} className="bg-ink p-5 sm:p-6">
              <Modality kind={i} />
              <p className="semiwide mt-4 text-xl font-bold tracking-tight">{m.name}</p>
              <p className="mt-1 text-sm text-mist">{m.note}</p>
            </li>
          ))}
        </ul>
        <p data-step="4" className="mt-6 border-l-2 border-accent-soft pl-4 text-lg leading-relaxed text-pretty">
          {problem.idea}
        </p>
      </div>
    </div>
  );
}

/** Tiny glyphs for each kind of imagery. Decorative. */
function Modality({ kind }: { kind: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 40" className="h-10 w-16">
      {kind === 0 && (
        <g fill="none" stroke="#ece6d9" strokeWidth="1.5">
          <rect x="2" y="2" width="60" height="36" />
          <path d="M2 30 18 18l10 8 14-14 20 16" />
          <circle cx="48" cy="10" r="3" fill="#e3313c" stroke="none" />
        </g>
      )}
      {kind === 1 && (
        <g>
          {[0, 1, 2, 3].map((b) => (
            <rect key={b} x={4 + b * 8} y={4 + b * 6} width="40" height="22" fill="none" stroke="#ece6d9" strokeOpacity={0.3 + b * 0.2} strokeWidth="1.5" />
          ))}
          <rect x="28" y="22" width="32" height="14" fill="#e3313c" opacity="0.9" />
        </g>
      )}
      {kind === 2 && (
        <g fill="none" stroke="#ece6d9" strokeWidth="1.5">
          {[8, 16, 24].map((r) => (
            <path key={r} d={`M8 36a${r} ${r} 0 0 1 ${r} -${r}`} strokeOpacity={1 - r / 40} />
          ))}
          <circle cx="8" cy="36" r="3" fill="#e3313c" stroke="none" />
          <path d="M34 8h26M34 14h18M34 20h22" strokeOpacity="0.6" />
        </g>
      )}
      {kind === 3 && (
        <g fill="none" stroke="#ece6d9" strokeWidth="1.5">
          <rect x="2" y="6" width="26" height="28" />
          <rect x="36" y="6" width="26" height="28" />
          <path d="M8 26l8-10 6 6" />
          <path d="M42 26l8-10 6 6" />
          <rect x="44" y="10" width="10" height="8" fill="#e3313c" stroke="none" />
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Stage C: the pipeline                                               */

const statusStyle: Record<StageStatus, { label: string; className: string }> = {
  built: { label: "Built", className: "bg-accent-soft text-ink border-accent-soft" },
  scaffolded: { label: "Scaffolded", className: "border-paper/70 text-paper" },
  planned: { label: "Planned", className: "border-dashed border-mist text-mist" },
};

function PipelineStage() {
  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p data-step="0" className="text-sm font-semibold text-accent-soft">How it works</p>
          <h3 data-step="1" className="scan wide mt-4 text-[clamp(2.1rem,4.2vw,4.25rem)] leading-[0.92] font-black tracking-[-0.04em] text-balance">
            From a question to evidence.
          </h3>
        </div>
        <p data-step="2" className="text-sm leading-relaxed text-mist lg:col-span-4">
          Each step is labelled for where the prototype is today. The front half runs in the live app; the
          analysis half is designed and being integrated.
        </p>
      </div>

      <ol data-step="3" className="pipe relative mt-10 grid gap-6 lg:mt-14 lg:grid-cols-5 lg:gap-4">
        <span aria-hidden="true" className="absolute top-0 bottom-0 left-[9px] w-[2px] bg-ink-soft lg:top-[9px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-[2px] lg:w-full">
          <span className="pipe-line absolute inset-0 bg-accent-soft" />
        </span>
        {satquery.pipeline.map((step, k) => (
          <li
            key={step.title}
            className="pipe-node relative pl-10 lg:pt-10 lg:pl-0"
            style={{ ["--k" as string]: k }}
          >
            <span
              aria-hidden="true"
              className={`absolute top-0 left-0 size-5 border-2 ${
                step.status === "built" ? "border-accent-soft bg-accent-soft" : step.status === "scaffolded" ? "border-paper bg-ink" : "border-dashed border-mist bg-ink"
              }`}
            />
            <span className={`inline-flex border px-2 py-0.5 text-[0.7rem] font-semibold ${statusStyle[step.status].className}`}>
              {statusStyle[step.status].label}
            </span>
            <p className="semiwide mt-3 text-xl leading-tight font-bold tracking-tight">{step.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-paper/70">{step.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stage D: architecture and my part                                   */

function BuildStage() {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <p data-step="0" className="text-sm font-semibold text-accent-soft">Architecture</p>
        <h3 data-step="1" className="scan wide mt-4 text-[clamp(2rem,3.6vw,3.5rem)] leading-[0.92] font-black tracking-[-0.04em]">
          What it’s built on.
        </h3>
        <dl data-step="2" className="mt-8 divide-y divide-ink-soft border-y border-ink-soft">
          {satquery.architecture.map((row) => (
            <div key={row.layer} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <dt className="text-sm text-mist">{row.layer}</dt>
              <dd className="font-medium">{row.items.join(", ")}</dd>
            </div>
          ))}
          <div className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="text-sm text-mist">Models</dt>
            <dd className="font-medium text-mist">
              EarthMind-4B, MCD-Mamba <span className="ml-1 border border-dashed border-mist px-1.5 py-px text-[0.7rem]">Planned</span>
            </dd>
          </div>
        </dl>
      </div>

      <div className="lg:col-span-5">
        <div data-step="3" className="bg-card p-6 text-ink sm:p-8">
          <p className="text-sm font-semibold text-graphite">My part</p>
          <ul className="mt-4 space-y-3">
            {satquery.myPart.map((item) => (
              <li key={item} className="flex gap-3 leading-snug">
                <span aria-hidden="true" className="mt-[0.55em] h-[2px] w-3 shrink-0 bg-ink" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-rule pt-4 text-sm text-graphite">{satquery.teamNote}</p>
        </div>
        <p data-step="4" className="mt-4 text-sm text-mist">{satquery.context}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stage E: live demo                                                  */

function DemoStage() {
  const shot = satquery.screenshot;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <p data-step="0" className="text-sm font-semibold text-accent-soft">Live demo</p>
        <h3 data-step="1" className="scan wide mt-4 text-[clamp(2.1rem,4.2vw,4.25rem)] leading-[0.92] font-black tracking-[-0.04em]">
          Try the prototype.
        </h3>
        <p data-step="2" className="mt-6 text-base leading-relaxed text-paper/75 text-pretty">{satquery.liveNote}</p>
        <div data-step="3" className="mt-8 flex flex-col items-start gap-3">
          <a
            href={satquery.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-accent-soft px-6 py-4 text-lg font-semibold text-ink transition-colors hover:bg-card"
          >
            Open the live prototype
            <Icon name="arrow-up-right" size={18} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <Link href={`/work/${satquery.slug}`} className="group inline-flex items-center gap-2 border-b border-paper/40 pb-0.5 text-sm font-semibold hover:border-accent-soft hover:text-accent-soft">
            Read the full case study
            <Icon name="arrow-right" size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <a
        href={satquery.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="story-media block lg:col-span-8"
      >
        <figure className="overflow-hidden border border-paper/15 bg-ink-soft">
          <div className="flex items-center gap-3 border-b border-paper/10 px-3 py-2">
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-paper/25" />
              <span className="size-2.5 rounded-full bg-paper/25" />
              <span className="size-2.5 rounded-full bg-paper/25" />
            </span>
            <span className="truncate rounded-sm bg-ink px-2 py-0.5 text-[0.7rem] text-mist">
              {satquery.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </span>
          </div>
          <div className="story-media-inner">
            {shot ? (
              <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(min-width: 1024px) 60vw, 100vw" className="h-auto w-full" />
            ) : (
              <div className="aspect-[16/10] p-8">
                <GeoField className="h-full w-full" />
              </div>
            )}
          </div>
        </figure>
      </a>
    </div>
  );
}

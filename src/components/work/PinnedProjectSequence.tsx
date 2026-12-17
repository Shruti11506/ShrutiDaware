"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { projects as allProjects } from "@/content/projects";
import { prefersReducedMotion, trackScroll } from "@/lib/scroll";
import { ScrollScene } from "../motion/ScrollScene";
import { ProjectStory } from "./ProjectStory";

const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * Selected work.
 *
 * Large screens: the section is pinned with CSS `position: sticky` while
 * each project gets one screen of scroll. Projects hand over to each other
 * as you scroll, in both directions, and the page then releases normally.
 * Nothing intercepts the scroll wheel, so the page never feels hijacked.
 *
 * Phones, tablets and reduced motion: the same stories stack as ordinary
 * sections, so there are no tall empty gaps and nothing depends on timing.
 * This stacked layout is also what renders before JavaScript loads.
 */
/** Every project, SatQuery AI first. It also has its own featured story above. */
const projects = allProjects;

export function PinnedProjectSequence({
  allowPin = false,
  title = "Work",
  tone = "paper",
}: {
  tone?: "ink" | "paper";
  /** Pin the sequence on large screens. Off while SatQuery has the pinned story. */
  allowPin?: boolean;
  title?: string;
}) {
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const total = projects.length;

  useEffect(() => {
    if (!allowPin) return;
    const query = window.matchMedia(PIN_QUERY);
    const apply = () => setPinned(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, [allowPin]);

  useEffect(() => {
    if (!pinned || !section.current) return;
    return trackScroll(
      section.current,
      "pin",
      (p) => {
        const scaled = p * total;
        const index = Math.min(total - 1, Math.floor(scaled));
        setActive(index);
        // Progress within the current project, for image drift.
        stage.current?.style.setProperty("--lp", Math.min(1, scaled - index).toFixed(4));
      },
      true,
    );
  }, [pinned, total]);

  const goTo = useCallback(
    (index: number) => {
      const el = section.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const span = el.offsetHeight - window.innerHeight;
      window.scrollTo({
        top: top + ((index + 0.08) / total) * span,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    },
    [total],
  );

  return (
    <ScrollScene as="div" mode="enter" className="relative z-10 -mt-px">
      {/* The dark field opens up from the hero as it arrives. */}
      <div aria-hidden="true" className={`clip-reveal absolute inset-0 ${tone === "ink" ? "bg-ink" : "bg-paper-deep"}`} />

      <section
        id="work"
        ref={section}
        aria-labelledby="work-title"
        className={`relative ${tone === "ink" ? "on-ink text-paper" : "text-ink"}`}
        style={pinned ? { height: `${total * 100 + 20}svh` } : undefined}
      >
        <div
          ref={stage}
          className={
            pinned
              ? "sticky top-0 flex h-svh flex-col overflow-hidden px-12 pt-24 pb-10"
              : "mx-auto max-w-[90rem] px-4 pt-20 pb-24 sm:px-8 lg:px-12"
          }
        >
          <div className="mx-auto flex w-full max-w-[90rem] flex-wrap items-end justify-between gap-6">
            <h2 id="work-title" className="scan wide text-[clamp(2.25rem,4.5vw,4.25rem)] leading-[0.9] font-black tracking-[-0.04em]">
              {title}
            </h2>
            {pinned && (
              <nav aria-label="Projects" className="flex flex-wrap gap-1">
                {projects.map((project, i) => (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={i === active ? "true" : undefined}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                      i === active ? "" : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    {project.name}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-0.5 h-[2px] origin-left bg-accent-soft transition-transform duration-500 ${
                        i === active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </button>
                ))}
              </nav>
            )}
          </div>

          {pinned ? (
            <div className="relative mx-auto mt-8 w-full max-w-[90rem] flex-1">
              {projects.map((project, i) => {
                const state = i === active ? "active" : i < active ? "before" : "after";
                return (
                  <div
                    key={project.slug}
                    className="story-panel absolute inset-0 flex items-center"
                    data-state={state}
                    inert={i !== active}
                  >
                    <div className="w-full">
                      <ProjectStory project={project} index={i} total={total} priority={i === 0} tone={tone} />
                    </div>
                  </div>
                );
              })}
              {/* Progress through the sequence. */}
              <div aria-hidden="true" className="absolute right-0 -bottom-2 left-0 flex gap-2">
                {projects.map((project, i) => (
                  <span key={project.slug} className="h-[2px] flex-1 overflow-hidden bg-ink-soft">
                    <span
                      className="block h-full origin-left bg-accent-soft"
                      style={{
                        transform: `scaleX(${i < active ? 1 : i === active ? "var(--lp, 0)" : 0})`,
                      }}
                    />
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-14 space-y-24 sm:space-y-28">
              {projects.map((project, i) => (
                <ScrollScene key={project.slug} mode="cross" className="story-static">
                  <ProjectStory project={project} index={i} total={total} tone={tone} />
                </ScrollScene>
              ))}
            </div>
          )}
        </div>
      </section>
    </ScrollScene>
  );
}

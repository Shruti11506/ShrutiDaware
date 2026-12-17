"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { getProject } from "@/content/projects";
import { skills } from "@/content/skills";
import type { Skill } from "@/content/types";
import { filled } from "@/lib/todo";
import { Icon } from "./Icon";
import { AnimatedHeading } from "./motion/AnimatedHeading";
import { ScrollScene } from "./motion/ScrollScene";

type Selected = { group: number; skill: number };

/**
 * Skills as grouped typography. Hover, focus or tap a skill to see one
 * honest line about it and, where verified, the project that uses it.
 * Large screens show the note in a side panel; small screens show it
 * under the skill.
 */
export function SkillsSection() {
  const [selected, setSelected] = useState<Selected>({ group: 0, skill: 0 });
  const panelId = useId();

  const groups = skills.map((group) => ({
    ...group,
    items: group.items.map((item) => filled(item)).filter((item): item is Skill => Boolean(item)),
  }));
  const current = groups[selected.group]?.items[selected.skill];
  const project = current?.project ? getProject(current.project) : undefined;

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative bg-paper">
      <div className="mx-auto max-w-[90rem] px-4 py-24 sm:px-8 lg:px-12 lg:py-36">
        <ScrollScene mode="enter" className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <AnimatedHeading
            id="skills-title"
            text="What I work with"
            className="wide text-[clamp(2.5rem,6vw,6rem)] leading-[0.9] font-black tracking-[-0.04em] lg:col-span-8"
          />
          <p className="rise max-w-[44ch] text-lg leading-relaxed text-graphite lg:col-span-4 lg:pb-2">
            Only what’s on my résumé or in my projects. Select a skill to see where it comes from.
          </p>
        </ScrollScene>

        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-8">
            {groups.map((group, g) => (
              <ScrollScene
                key={group.title}
                mode="cross"
                className="px"
                style={{ ["--px-y" as string]: g % 2 === 0 ? "-24px" : "24px" }}
              >
                <div className="border-t-2 border-ink pt-5">
                  <h3 className="semiwide text-sm font-bold">{group.title}</h3>
                  <p className="mt-1 text-sm text-graphite">{group.note}</p>
                </div>
                <ul className="mt-5 flex flex-wrap gap-x-1 gap-y-1">
                  {group.items.map((skill, s) => {
                    const isActive = selected.group === g && selected.skill === s;
                    return (
                      <li key={skill.name} className="w-full">
                        <button
                          type="button"
                          aria-pressed={isActive}
                          aria-controls={panelId}
                          onClick={() => setSelected({ group: g, skill: s })}
                          onMouseEnter={() => setSelected({ group: g, skill: s })}
                          onFocus={() => setSelected({ group: g, skill: s })}
                          className={`group semiwide flex w-full items-baseline justify-between gap-4 py-1 text-left text-[clamp(1.35rem,2.1vw,1.9rem)] leading-tight font-bold tracking-[-0.02em] transition-colors ${
                            isActive ? "text-ink" : "text-ink/55 hover:text-ink"
                          }`}
                        >
                          <span className="relative">
                            {skill.name}
                            <span
                              aria-hidden="true"
                              className={`absolute -bottom-0.5 left-0 h-[3px] w-full origin-left bg-accent-soft transition-transform duration-300 ${
                                isActive ? "scale-x-100" : "scale-x-0"
                              }`}
                            />
                          </span>
                          {skill.project && (
                            <span className="shrink-0 text-xs font-medium text-graphite" style={{ fontVariationSettings: '"wdth" 100' }}>
                              in a project
                            </span>
                          )}
                        </button>
                        {/* Small screens: the note sits under the selected skill. */}
                        {isActive && (
                          <p className="pt-1 pb-3 text-sm leading-relaxed text-graphite lg:hidden">{skill.note}</p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </ScrollScene>
            ))}
          </div>

          {/* Large screens: one note panel that follows the selection. */}
          <aside
            id={panelId}
            aria-live="polite"
            className="hidden lg:col-span-4 lg:block"
          >
            <div className="on-ink sticky top-28 bg-ink p-8 text-paper">
              <p className="text-sm text-mist">{groups[selected.group]?.title}</p>
              <p className="wide mt-3 text-4xl leading-none font-black tracking-[-0.03em] text-accent-soft">
                {current?.name}
              </p>
              <p className="mt-6 text-lg leading-relaxed text-paper/90">{current?.note}</p>
              {project ? (
                <Link
                  href={`/work/${project.slug}`}
                  className="group mt-8 inline-flex items-center gap-2 border-b border-accent-soft pb-0.5 text-sm font-semibold text-paper hover:text-accent-soft"
                >
                  See it in {project.name}
                  <Icon name="arrow-right" size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
              ) : (
                <p className="mt-8 text-sm text-mist">From my coursework and résumé.</p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

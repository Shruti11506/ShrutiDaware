import { experience } from "@/content/experience";
import type { ExperienceEntry, ExperienceKind } from "@/content/types";
import { filled } from "@/lib/todo";
import { AnimatedHeading } from "./motion/AnimatedHeading";
import { ScrollScene } from "./motion/ScrollScene";

const kindLabel: Record<ExperienceKind, string> = {
  hackathon: "Competing",
  community: "Community",
  leadership: "Leading",
  recognition: "Recognition",
  arts: "Performing",
  education: "Learning",
};

/**
 * Leadership, competition and life outside code as a sequence of
 * editorial panels. A line draws down the page as you scroll, and each
 * panel rises into place as it arrives (and settles back as you leave).
 */
export function ExperienceTimeline() {
  const entries = experience.filter((entry) => filled(entry.title));
  if (entries.length === 0) return null;

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative overflow-hidden bg-paper-deep">
      <div className="mx-auto max-w-[90rem] px-4 py-24 sm:px-8 lg:px-12 lg:py-36">
        <ScrollScene mode="enter" className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <AnimatedHeading
            id="experience-title"
            text="Beyond the code"
            className="wide text-[clamp(2.5rem,6vw,6rem)] leading-[0.9] font-black tracking-[-0.04em] lg:col-span-8"
          />
          <p className="rise max-w-[44ch] text-lg leading-relaxed text-graphite lg:col-span-4 lg:pb-2">
            Leading, competing and performing: the parts of my life that happen in a team, under a
            deadline or in front of a room.
          </p>
        </ScrollScene>

        <ScrollScene as="ol" mode="cross" className="relative mt-20 lg:mt-28">
          {/* The spine draws itself as the list scrolls through. */}
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[7px] w-[2px] bg-ink/10 lg:left-[calc(25%+7px)]">
            <span className="draw-y absolute inset-0 bg-ink" />
          </span>
          {entries.map((entry, i) => (
            <Panel key={i} entry={entry} />
          ))}
        </ScrollScene>
      </div>
    </section>
  );
}

function Panel({ entry }: { entry: ExperienceEntry }) {
  const title = filled(entry.title);
  const organisation = filled(entry.organisation);
  const detail = filled(entry.detail);
  const period = filled(entry.period);
  const isArts = entry.kind === "arts";

  return (
    <ScrollScene as="li" mode="enter" className="relative grid gap-4 pb-16 pl-10 last:pb-0 lg:grid-cols-4 lg:gap-10 lg:pl-0">
      <div className="rise lg:pr-10 lg:text-right">
        <p className="text-sm font-semibold text-ink">{kindLabel[entry.kind]}</p>
        {period && <p className="mt-1 text-sm text-graphite">{period}</p>}
      </div>

      <span
        aria-hidden="true"
        className="absolute top-1 left-0 size-4 border-2 border-ink bg-accent-soft lg:left-1/4"
      />

      <div className="rise relative lg:col-span-3 lg:pl-14">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <h3 className="scan wide text-[clamp(1.85rem,3.6vw,3.25rem)] leading-[0.95] font-black tracking-[-0.035em] text-balance">
            {title}
          </h3>
          {entry.result && (
            <span className="semiwide bg-ink px-3 py-1 text-lg font-bold text-accent-soft">{entry.result}</span>
          )}
        </div>
        {organisation && <p className="mt-3 text-lg font-medium text-graphite">{organisation}</p>}
        {detail && <p className="mt-4 max-w-[58ch] leading-relaxed">{detail}</p>}

        {isArts && <RhythmMark />}
      </div>
    </ScrollScene>
  );
}

/**
 * A quiet nod to Kathak: a ring of ghungroo-like beads that turns with
 * the scroll, like a slow chakkar. Decorative only.
 */
function RhythmMark() {
  const beads = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2;
    return {
      cx: Math.round((50 + Math.cos(angle) * 40) * 100) / 100,
      cy: Math.round((50 + Math.sin(angle) * 40) * 100) / 100,
      big: i % 4 === 0,
    };
  });
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className="turn pointer-events-none absolute -top-6 right-0 hidden size-28 text-ink/25 sm:block lg:size-36"
    >
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.6" />
      {beads.map((b, i) => (
        <circle
          key={i}
          cx={b.cx}
          cy={b.cy}
          r={b.big ? 3.2 : 1.8}
          className={b.big ? "fill-accent" : "fill-current"}
        />
      ))}
    </svg>
  );
}

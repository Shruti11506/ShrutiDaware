import Link from "next/link";
import type { Project } from "@/content/types";
import { filled } from "@/lib/todo";
import { Icon } from "../Icon";
import { ProjectVisual } from "../ProjectVisual";
import { StatusMark } from "../StatusMark";

/**
 * One project, told as a short story: what it is, what it's built with,
 * and a large preview. Used inside the pinned sequence on large screens
 * and as a stacked section on phones, tablets and reduced motion.
 *
 * Elements marked `data-step` enter in order when the panel becomes active.
 */
export function ProjectStory({
  project,
  index,
  total,
  priority = false,
  tone = "ink",
}: {
  project: Project;
  index: number;
  total: number;
  priority?: boolean;
  tone?: "ink" | "paper";
}) {
  const t =
    tone === "ink"
      ? { meta: "text-mist", title: "text-paper", body: "text-paper/85", dot: "bg-accent-soft", primary: "bg-accent-soft text-ink hover:bg-card", secondary: "border-paper/40 text-paper hover:border-accent-soft hover:text-accent-soft" }
      : { meta: "text-graphite", title: "text-ink", body: "text-ink/80", dot: "bg-accent", primary: "bg-ink text-paper hover:bg-accent-soft hover:text-ink", secondary: "border-ink/40 text-ink hover:border-ink hover:bg-ink hover:text-paper" };
  const href = `/work/${project.slug}`;
  const live = filled(project.links.live);
  const stack = filled(project.stack);
  const contribution = filled(project.contribution);
  const highlights = filled(project.highlights)?.slice(0, 3);
  const problem = firstSentences(project.problem, 2);
  const flip = index % 2 === 1;

  return (
    <article
      aria-labelledby={`story-${project.slug}`}
      className="grid gap-10 lg:grid-cols-12 lg:gap-12"
    >
      <div className={`lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
        <div data-step="0" className={`flex flex-wrap items-center gap-x-3 gap-y-2 text-sm ${t.meta}`}>
          <StatusMark status={project.status} tone={tone} />
          {project.featured && <span className={`text-xs font-semibold ${tone === "ink" ? "text-accent-soft" : "text-accent"}`}>Featured</span>}
          <span>{project.category}</span>
          {typeof project.year === "string" && <span>{project.year}</span>}
        </div>

        <h3
          id={`story-${project.slug}`}
          data-step="1"
          className={`scan wide mt-6 text-[clamp(2.5rem,5.2vw,5.5rem)] leading-[0.9] font-black tracking-[-0.045em] text-balance ${t.title}`}
        >
          {project.name}
        </h3>

        <p data-step="2" className={`mt-6 max-w-[44ch] text-lg leading-relaxed text-pretty ${t.body}`}>
          {project.summary}
        </p>

        <dl data-step="3" className={`mt-8 space-y-5 border-t pt-6 text-[0.95rem] leading-relaxed ${tone === "ink" ? "border-ink-soft" : "border-rule"}`}>
          <div>
            <dt className={`text-sm font-semibold ${t.title}`}>The problem</dt>
            <dd className={`mt-1 ${t.body}`}>{problem}</dd>
          </div>
          {project.team && typeof project.team === "string" && (
            <div>
              <dt className={`text-sm font-semibold ${t.title}`}>Team</dt>
              <dd className={`mt-1 ${t.body}`}>{project.team}</dd>
            </div>
          )}
          {contribution && (
            <div>
              <dt className={`text-sm font-semibold ${t.title}`}>My part</dt>
              <dd className={`mt-1 ${t.body}`}>{contribution}</dd>
            </div>
          )}
          {highlights && highlights.length > 0 && (
            <div>
              <dt className={`text-sm font-semibold ${t.title}`}>{project.status === "deployed" ? "What it does" : "What’s built so far"}</dt>
              <dd className="mt-2">
                <ul className="space-y-2">
                  {highlights.map((item) => (
                    <li key={item} className={`flex gap-3 ${t.body}`}>
                      <span aria-hidden="true" className={`mt-[0.6em] h-[2px] w-3 shrink-0 ${t.dot}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
          {!contribution && !highlights && (
            <div>
              <dt className={`text-sm font-semibold ${t.title}`}>Status</dt>
              <dd className={`mt-1 ${t.body}`}>Details of the build are being written up. The case study has the full context.</dd>
            </div>
          )}
        </dl>

        {stack && (
          <ul data-step="3" className={`mt-6 flex flex-wrap gap-x-4 gap-y-1.5 text-sm ${t.meta}`} aria-label="Built with">
            {stack.map((tech) => (
              <li key={tech} className="flex items-center gap-2">
                <span aria-hidden="true" className={`size-1 ${t.dot}`} />
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div data-step="4" className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            href={href}
            className={`group inline-flex items-center gap-3 px-5 py-3.5 font-semibold transition-colors ${t.primary}`}
          >
            Read the case study
            <span className="sr-only">: {project.name}</span>
            <Icon name="arrow-right" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          {project.featured && (
            <Link
              href="/#satquery-story"
              className={`group inline-flex items-center gap-2 border px-5 py-3.5 font-semibold transition-colors ${t.secondary}`}
            >
              See the project story
              <Icon name="arrow-down" size={16} />
            </Link>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex items-center gap-2 border px-5 py-3.5 font-semibold transition-colors ${t.secondary}`}
            >
              Visit live site
              <Icon name="arrow-up-right" size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>

        <p data-step="5" className={`mt-10 hidden text-xs lg:block ${t.meta}`} aria-hidden="true">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
      </div>

      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={`story-media block self-start lg:sticky lg:top-28 lg:col-span-7 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-6"}`}
      >
        <ProjectVisual project={project} priority={priority} compact />
      </Link>
    </article>
  );
}

/** The first `n` sentences of a passage, for a short summary. */
function firstSentences(text: string, n: number): string {
  const parts = text.match(/[^.!?]+[.!?]+(\s|$)/g);
  return parts ? parts.slice(0, n).join("").trim() : text;
}

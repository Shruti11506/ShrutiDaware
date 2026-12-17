import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Fill, Placeholder, visible } from "@/components/Placeholder";
import { ProjectVisual } from "@/components/ProjectVisual";
import { StatusMark } from "@/components/StatusMark";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { filled } from "@/lib/todo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: project.name,
      description: project.summary,
      url: `/work/${project.slug}`,
    },
  };
}

const statusNote = {
  deployed: "This project is live.",
  prototype: "This is a working prototype, not a finished product.",
  concept: "This is a concept. The ideas below are designed, not built.",
} as const;

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const live = filled(project.links.live);
  const repo = filled(project.links.repo);

  return (
    <article className="mx-auto max-w-[90rem] px-4 pt-8 pb-20 sm:px-8 lg:px-12 lg:pb-28">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 text-sm font-medium text-graphite hover:text-ink"
      >
        <Icon name="arrow-left" size={16} />
        All work
      </Link>

      <header className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-graphite">
            <StatusMark status={project.status} />
            <span>{project.category}</span>
            <Fill value={project.year} />
          </div>
          <h1 className="scan wide mt-6 text-display font-black tracking-[-0.045em] text-balance">
            {project.name}
          </h1>
          <p className="mt-8 max-w-[48ch] text-xl leading-relaxed text-pretty sm:text-2xl sm:leading-snug">
            {project.summary}
          </p>
        </div>

        <dl className="grid content-start gap-5 border-t border-ink pt-5 text-sm lg:col-span-4 lg:mt-14">
          <div>
            <dt className="text-graphite">Stage</dt>
            <dd className="mt-1 font-semibold">{statusNote[project.status]}</dd>
          </div>
          {visible(project.team) && (
          <div>
            <dt className="text-graphite">Team</dt>
            <dd className="mt-1 font-semibold">
              <Fill value={project.team} />
            </dd>
          </div>
          )}
          <div>
            <dt className="text-graphite">Links</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {live ? (
                <ExternalButton href={live} label="Visit live site" primary />
              ) : (
                <Fill value={project.links.live} />
              )}
              {repo ? (
                <ExternalButton href={repo} label="View repository" />
              ) : (
                <Fill value={project.links.repo} />
              )}
              {!live && !repo && (!site.showPlaceholders || (project.links.live === undefined && project.links.repo === undefined)) && (
                <span className="font-semibold">No public links yet</span>
              )}
            </dd>
          </div>
        </dl>
      </header>

      <div className="mt-14 lg:mt-20">
        <ProjectVisual project={project} priority sizes="(min-width: 1440px) 1340px, 100vw" />
      </div>

      <div className="mt-16 grid gap-y-14 lg:mt-24 lg:grid-cols-12 lg:gap-x-10">
        <CaseSection title="The problem">
          <p>{project.problem}</p>
        </CaseSection>

        {project.audience && (
          <CaseSection title="Who it’s for">
            <p>{project.audience}</p>
          </CaseSection>
        )}

        {visible(project.contribution) && (
        <CaseSection title="What I did">
          <Fill value={project.contribution} render={(v) => <p>{v}</p>} />
        </CaseSection>
        )}

        {visible(project.highlights) && (
        <CaseSection title="How it works">
          <Fill
            value={project.highlights}
            render={(items) => (
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span aria-hidden="true" className="mt-[0.65em] h-[2px] w-4 shrink-0 bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          />
        </CaseSection>

        )}

        {visible(project.stack) && (
        <CaseSection title="Built with">
          <Fill
            value={project.stack}
            render={(stack) => (
              <ul className="flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <li key={tech} className="border border-ink px-3 py-1 text-base font-medium">
                    {tech}
                  </li>
                ))}
              </ul>
            )}
          />
        </CaseSection>

)}

        {project.decisions && project.decisions.length > 0 && (
          <CaseSection title="Decisions">
            <ul className="space-y-5">
              {project.decisions.map((item) => {
                const [lead, ...rest] = item.split(". ");
                return (
                  <li key={item}>
                    <span className="font-semibold text-ink">{lead}.</span>{" "}
                    <span className="text-graphite">{rest.join(". ")}</span>
                  </li>
                );
              })}
            </ul>
          </CaseSection>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <section aria-label="More screenshots" className="grid gap-6 border-t border-rule pt-6 lg:col-span-12 lg:grid-cols-12 lg:gap-10">
            <h2 className="semiwide text-xl font-bold tracking-tight lg:col-span-3">On screen</h2>
            <div className="grid items-start gap-6 sm:grid-cols-[1fr_auto] lg:col-span-9">
              {project.gallery.map((image) => (
                <div key={image.src} className={image.height > image.width ? "mx-auto w-full max-w-[16rem]" : ""}>
                  <ProjectVisual
                    project={project}
                    image={image}
                    sizes={image.height > image.width ? "256px" : "(min-width: 1024px) 50vw, 100vw"}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {project.planned && project.planned.length > 0 && (
          <CaseSection title={project.status === "deployed" ? "Not in the live site" : "Not built yet"}>
            <p className="mb-4 text-graphite">
              {project.status === "deployed"
                ? "Work that exists but isn’t part of what visitors see:"
                : "Planned next, and not part of what exists today:"}
            </p>
            <ul className="space-y-3">
              {project.planned.map((item) => (
                <li key={item} className="flex gap-4">
                  <span aria-hidden="true" className="mt-[0.6em] size-2 shrink-0 border border-ink" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CaseSection>
        )}

        {!project.image && site.showPlaceholders && (
          <CaseSection title="Screenshots">
            <Placeholder hint="Real screenshots in /public/projects, then set `image` in projects.ts" />
          </CaseSection>
        )}
      </div>

      {next && next.slug !== project.slug && (
        <nav aria-label="Next project" className="mt-24 border-t border-ink pt-8 lg:mt-32">
          <Link href={`/work/${next.slug}`} className="group block">
            <span className="text-sm font-medium text-graphite">Next project</span>
            <span className="wide mt-3 flex items-center gap-4 text-heading font-black tracking-[-0.035em] group-hover:underline group-hover:decoration-accent-soft group-hover:decoration-4 group-hover:underline-offset-8">
              {next.name}
              <Icon
                name="arrow-right"
                size={36}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-2"
              />
            </span>
          </Link>
        </nav>
      )}
    </article>
  );
}

function CaseSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-rule pt-6 lg:col-span-12 lg:grid-cols-12 lg:gap-10">
      <h2 className="semiwide text-xl font-bold tracking-tight lg:col-span-3">{title}</h2>
      <div className="max-w-[64ch] text-lg leading-relaxed text-pretty lg:col-span-7">{children}</div>
    </section>
  );
}

function ExternalButton({ href, label, primary = false }: { href: string; label: string; primary?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
        primary ? "bg-ink text-paper hover:bg-accent-soft hover:text-ink" : "border border-ink hover:bg-ink hover:text-paper"
      }`}
    >
      {label}
      <Icon name="arrow-up-right" size={16} />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

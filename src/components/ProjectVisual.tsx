import Image from "next/image";
import type { ComponentType } from "react";
import type { Project, ProjectImage } from "@/content/types";
import { GeoField } from "./satquery/GeoField";

/**
 * A project's visual. Uses the real screenshot when `project.image` is set;
 * otherwise draws an illustration that is clearly labelled as one.
 */
export function ProjectVisual({
  project,
  priority = false,
  sizes = "(min-width: 1024px) 58vw, 100vw",
  image = project.image,
  compact = false,
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
  /** Show a specific screenshot instead of the project's main one. */
  image?: ProjectImage;
  /** Shorter illustration panel, for tight layouts. */
  compact?: boolean;
}) {
  if (image) {
    const host = project.links.live && typeof project.links.live === "string"
      ? project.links.live.replace(/^https?:\/\//, "").replace(/\/$/, "")
      : undefined;
    return (
      <figure className="overflow-hidden border border-rule bg-card shadow-[0_1px_2px_rgba(18,20,23,0.06),0_18px_40px_-24px_rgba(18,20,23,0.28)]">
        <div aria-hidden="true" className="flex items-center gap-3 border-b border-ink/10 bg-paper-deep px-3 py-2">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-ink/20" />
            <span className="size-2.5 rounded-full bg-ink/20" />
            <span className="size-2.5 rounded-full bg-ink/20" />
          </span>
          {host && (
            <span className="truncate rounded-sm bg-paper px-2 py-0.5 text-[0.7rem] text-graphite">{host}</span>
          )}
        </div>
        <div className="story-media-inner overflow-hidden">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={sizes}
            priority={priority}
            className="h-auto w-full"
          />
        </div>
        <figcaption className="sr-only">Screenshot of the live site</figcaption>
      </figure>
    );
  }

  const { Art, caption, surface } = illustrations[project.visual];
  return (
    <figure className={`relative ${surface}`}>
      <div className={`w-full p-6 sm:p-10 ${compact ? "aspect-[16/10]" : "aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]"}`}>
        <div className="story-media-inner mx-auto h-full max-w-[44rem]">
          <Art />
        </div>
      </div>
      <figcaption className="absolute top-0 left-0 px-4 py-3 text-xs font-medium opacity-80">
        {caption}
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */

function ErrorSeries() {
  // Fixed, hand-shaped series: noisy measured error and a smoother prediction.
  const measured = [
    22, 30, 26, 41, 35, 52, 47, 44, 61, 55, 68, 59, 74, 66, 63, 79, 71, 84, 76, 70, 88, 81, 92, 85,
  ];
  const predicted = [
    24, 27, 31, 35, 39, 44, 47, 50, 54, 57, 61, 63, 66, 68, 70, 73, 75, 78, 79, 80, 83, 85, 87, 88,
  ];
  const w = 400;
  const h = 300;
  const x = (i: number) => 30 + (i / (measured.length - 1)) * (w - 50);
  const y = (v: number) => h - 30 - (v / 100) * (h - 60);
  const path = (values: number[]) =>
    values.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("");

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" aria-hidden="true">
      <g stroke="currentColor" className="text-ink-soft" strokeWidth={1}>
        {[0.25, 0.5, 0.75].map((t) => (
          <line key={t} x1={30} x2={w - 20} y1={30 + t * (h - 60)} y2={30 + t * (h - 60)} />
        ))}
        <path d={`M30 30V${h - 30}H${w - 20}`} fill="none" className="text-mist" stroke="currentColor" />
      </g>
      <path d={path(measured)} fill="none" stroke="currentColor" className="text-paper" strokeWidth={1.5} />
      {measured.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r={2.5} className="fill-ink stroke-paper" strokeWidth={1.25} />
      ))}
      <path d={path(predicted)} fill="none" stroke="currentColor" className="text-accent-soft" strokeWidth={3} />
      <g className="fill-mist" fontSize={11}>
        <text x={34} y={24}>Error</text>
        <text x={w - 52} y={h - 12}>Time</text>
      </g>
      <g fontSize={11}>
        <rect x={48} y={46} width={12} height={3} className="fill-accent-soft" />
        <text x={66} y={51} className="fill-paper">Predicted</text>
        <circle cx={54} cy={66} r={3} className="fill-ink stroke-paper" strokeWidth={1.25} />
        <text x={66} y={70} className="fill-paper">Measured</text>
      </g>
    </svg>
  );
}

function PrescriptionFlow() {
  const nodes = [
    { x: 20, y: 40, label: "Prescription" },
    { x: 20, y: 200, label: "Pharmacist" },
    { x: 260, y: 200, label: "Patient" },
  ];
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      <g fill="none" stroke="currentColor" className="text-ink" strokeWidth={1.5}>
        <path d="M80 92V196" />
        <path d="M74 186l6 10 6-10" />
        <path d="M144 226H254" />
        <path d="M244 220l10 6-10 6" />
        <path d="M140 66H230Q260 66 260 96V140" strokeDasharray="4 5" />
        <path d="M320 196V170" strokeDasharray="4 5" />
      </g>
      {nodes.map((n) => (
        <g key={n.label}>
          <rect x={n.x} y={n.y} width={120} height={52} className="fill-paper stroke-ink" strokeWidth={1.5} />
          <text x={n.x + 14} y={n.y + 31} fontSize={14} fontWeight={600} className="fill-ink">
            {n.label}
          </text>
        </g>
      ))}
      <g>
        <rect x={232} y={118} width={150} height={52} className="fill-accent-soft stroke-ink" strokeWidth={1.5} />
        <text x={246} y={140} fontSize={13} fontWeight={700} className="fill-ink">AI support</text>
        <text x={246} y={157} fontSize={11} className="fill-ink">reads, checks, explains</text>
      </g>
      <g className="fill-graphite" fontSize={11}>
        <text x={90} y={150}>is filled by</text>
        <text x={156} y={218}>dispenses to</text>
      </g>
    </svg>
  );
}

function SiteWireframe() {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      <rect x={10} y={10} width={380} height={280} className="fill-paper stroke-ink" strokeWidth={1.5} />
      <path d="M10 34H390" className="stroke-ink" strokeWidth={1.5} />
      {[24, 36, 48].map((cx) => (
        <circle key={cx} cx={cx} cy={22} r={3.5} className="fill-none stroke-ink" strokeWidth={1.25} />
      ))}
      <rect x={70} y={16} width={180} height={12} rx={6} className="fill-paper-deep" />
      {/* Nav */}
      <rect x={30} y={50} width={60} height={8} className="fill-ink" />
      {[250, 290, 330].map((x) => (
        <rect key={x} x={x} y={52} width={30} height={5} className="fill-graphite" />
      ))}
      {/* Hero */}
      <rect x={30} y={80} width={200} height={16} className="fill-ink" />
      <rect x={30} y={102} width={150} height={16} className="fill-ink" />
      <rect x={30} y={128} width={170} height={5} className="fill-graphite" />
      <rect x={30} y={138} width={140} height={5} className="fill-graphite" />
      <rect x={30} y={154} width={70} height={18} className="fill-accent-soft stroke-ink" strokeWidth={1.25} />
      <rect x={250} y={80} width={120} height={92} className="fill-paper-deep stroke-ink" strokeWidth={1.25} />
      <path d="M250 172 290 128l24 26 18-16 38 34" className="fill-none stroke-ink" strokeWidth={1.25} />
      {/* Plan cards */}
      {[30, 147, 264].map((x) => (
        <g key={x}>
          <rect x={x} y={192} width={106} height={78} className="fill-none stroke-ink" strokeWidth={1.25} />
          <rect x={x + 10} y={204} width={50} height={7} className="fill-ink" />
          <rect x={x + 10} y={220} width={80} height={4} className="fill-graphite" />
          <rect x={x + 10} y={230} width={66} height={4} className="fill-graphite" />
          <rect x={x + 10} y={250} width={40} height={10} className="fill-none stroke-ink" strokeWidth={1} />
        </g>
      ))}
    </svg>
  );
}

function SatelliteArt() {
  return <GeoField className="h-full w-full" />;
}

const illustrations: Record<
  Project["visual"],
  { Art: ComponentType; caption: string; surface: string }
> = {
  gnss: {
    Art: ErrorSeries,
    caption: "Illustration, not project output",
    surface: "bg-ink-soft text-mist",
  },
  prescription: {
    Art: PrescriptionFlow,
    caption: "Concept diagram",
    surface: "bg-paper-deep text-graphite",
  },
  satellite: {
    Art: SatelliteArt,
    caption: "Illustration of the domain, not app output",
    surface: "bg-ink text-mist",
  },
  website: {
    Art: SiteWireframe,
    caption: "Wireframe sketch, not a screenshot",
    surface: "bg-accent-soft text-ink",
  },
};

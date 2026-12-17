import Image from "next/image";
import Link from "next/link";
import { satquery } from "@/content/satquery";
import { Icon } from "../Icon";
import { Words } from "../motion/AnimatedHeading";
import { ScrollScene } from "../motion/ScrollScene";
import { GeoField } from "./GeoField";

/**
 * The featured project's opening: the first section after the personal
 * introduction. Title lines drift in opposite directions and the
 * Earth-observation diagram and screenshot move at different rates as
 * the section passes through the viewport (layered parallax).
 */
export function SatQueryIntro() {
  const shot = satquery.screenshot;
  return (
    <ScrollScene
      as="section"
      mode="cross"
      id="satquery"
      aria-labelledby="satquery-intro-title"
      className="on-ink relative isolate scroll-mt-[-1.5rem] overflow-hidden bg-ink text-paper"
    >
      {/* Fine graticule, the slowest layer */}
      <div
        aria-hidden="true"
        className="px pointer-events-none absolute inset-0 -z-10"
        style={{ ["--px-y" as string]: "-80px" }}
      >
        <div className="absolute -inset-y-24 inset-x-0 bg-[linear-gradient(to_right,rgba(236,230,217,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(236,230,217,0.05)_1px,transparent_1px)] bg-[size:96px_96px]" />
      </div>

      <div className="relative mx-auto grid max-w-[90rem] gap-12 px-4 py-20 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-28">
        <div className="relative z-10 lg:col-span-7">
          <p className="flex items-center gap-3 text-sm font-semibold text-accent-soft">
            <span aria-hidden="true" className="h-px w-8 bg-accent-soft" />
            Featured project, in progress
          </p>

          <h2 id="satquery-intro-title" className="reveal-scroll scan-words wide mt-5 text-[clamp(3.5rem,11vw,10.5rem)] leading-[0.82] font-black tracking-[-0.055em]" style={{ ["--n" as string]: 4 }}>
            <span className="sr-only">{satquery.name}</span>
            <span aria-hidden="true" className="px block" style={{ ["--px-x" as string]: "-6vw" }}>
              <Words text="SatQuery" />
            </span>
            <span aria-hidden="true" className="px block text-accent" style={{ ["--px-x" as string]: "4vw" }}>
              <Words text="AI" start={1} />
            </span>
          </h2>

          <p className="semiwide mt-8 max-w-[22ch] text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.08] font-bold tracking-[-0.02em] text-balance">
            {satquery.headline}
          </p>
          <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-paper/75 text-pretty">{satquery.pitch}</p>
          <p className="mt-3 text-sm text-mist">{satquery.context}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/#satquery-story"
              className="group inline-flex items-center gap-3 bg-accent-soft px-6 py-4 font-semibold text-ink transition-colors hover:bg-card"
            >
              Explore the project story
              <Icon name="arrow-down" size={18} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </Link>
            <a
              href={satquery.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border border-paper/35 px-6 py-[15px] font-semibold transition-colors hover:border-accent-soft hover:text-accent-soft"
            >
              View live project
              <Icon name="arrow-up-right" size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div aria-hidden="true" className="relative min-h-[22rem] sm:min-h-[30rem] lg:col-span-5 lg:min-h-0">
          <div className="px absolute inset-0 flex items-center justify-center" style={{ ["--px-y" as string]: "-120px" }}>
            <GeoField className="h-full max-h-[38rem] w-full" />
          </div>
          {shot && (
            <div
              className="px absolute right-0 bottom-[4%] w-[78%] -rotate-2 border border-paper/20 bg-card p-1.5 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.6)] sm:w-[62%] lg:w-[74%]"
              style={{ ["--px-y" as string]: "-200px", ["--px-r" as string]: "4deg" }}
            >
              <Image src={shot.src} alt="" width={shot.width} height={shot.height} sizes="(min-width: 1024px) 30vw, 60vw" className="h-auto w-full" />
              <p className="flex items-center gap-2 px-1.5 pt-2 pb-0.5 text-xs font-semibold text-ink">
                <span className="size-1.5 rounded-full bg-accent" />
                Live prototype
              </p>
            </div>
          )}
          <ul className="pointer-events-none absolute bottom-[2%] left-[4%] hidden space-y-2 border-l border-accent-soft/60 pl-3 text-xs text-mist lg:block">
            <li>Sentinel-1, Sentinel-2, Cartosat, RISAT</li>
            <li>GeoTIFF in, validated before analysis</li>
          </ul>
        </div>
      </div>
    </ScrollScene>
  );
}

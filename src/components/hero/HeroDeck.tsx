"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { getProject } from "@/content/projects";
import { satquery } from "@/content/satquery";
import { site } from "@/content/site";
import type { Project } from "@/content/types";
import { prefersReducedMotion } from "@/lib/scroll";
import { Icon } from "../Icon";
import { Fill, visible } from "../Placeholder";
import { ProjectVisual } from "../ProjectVisual";
import { SocialLinks } from "../SocialLinks";
import { StatusMark } from "../StatusMark";

/**
 * The opening: a scroll-scrubbed introduction told with real work.
 *
 * Scroll is the timeline across four frames (name, curious, systems,
 * impact). A deck of cards from the actual projects rearranges between
 * frames: fanned out beside the name, NavSure and dravAI forward for
 * "curious", SatQuery AI forward for "systems", The Insurance Hub forward
 * for "impact". The type rises, blurs and clips in on its own stagger, in
 * reverse on the way back up.
 *
 * The page scrolls normally: the stage is CSS sticky and no input is
 * intercepted. With reduced motion or without JavaScript the four frames
 * stack as ordinary sections, each with its own card.
 */

const SCENES = 4;
const HOLD = 0.36;
/** Stage-heights of scroll per frame. */
const SCENE_SCROLL = 0.85;
const NAV = ["Intro", "Curious", "Systems", "Impact"];

/** Card pose: offset from stage centre (fractions of width/height), turn, scale, opacity, stacking. */
type Pose = { x: number; y: number; r: number; s: number; o: number; z: number };
const P = (x: number, y: number, r: number, s: number, o = 1, z = 1): Pose => ({ x, y, r, s, o, z });

const DECK = ["satquery-ai", "the-insurance-hub", "navsure", "dravai"] as const;

/** One pose per card per frame, in DECK order. Text sits left except frame 2. */
const POSES: Pose[][] = [
  // 0 intro: fanned out on the right
  [P(0.26, -0.07, -4, 1, 1, 4), P(0.22, 0.13, 5, 0.9, 1, 3), P(0.33, 0.17, 9, 0.78, 1, 2), P(0.17, -0.16, -10, 0.76, 1, 1)],
  // 1 curious: NavSure and dravAI forward
  [P(0.4, -0.27, 10, 0.66, 0.45, 1), P(0.42, 0.3, -8, 0.66, 0.45, 1), P(0.24, -0.07, -3, 1.05, 1, 4), P(0.29, 0.17, 4, 0.94, 1, 3)],
  // 2 systems: SatQuery AI large on the left
  [P(-0.25, 0, -2, 1.12, 1, 4), P(-0.05, 0.33, 6, 0.55, 0.3, 1), P(-0.39, 0.29, 8, 0.6, 0.35, 2), P(-0.4, -0.29, -8, 0.6, 0.35, 2)],
  // 3 impact: The Insurance Hub large on the right
  [P(0.4, -0.3, 8, 0.6, 0.35, 2), P(0.27, 0, 2, 1.12, 1, 4), P(0.1, 0.33, -6, 0.55, 0.3, 1), P(0.42, 0.31, -10, 0.55, 0.3, 1)],
];

const clamp01 = (x: number) => (x <= 0 ? 0 : x > 1 ? 1 : x);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Scroll progress to a frame coordinate in 0..n-1; each frame holds a while. */
const sceneCoord = (p: number, n: number, hold: number) => {
  const t = clamp01(p) * (n - 1);
  const i = Math.min(Math.floor(t), n - 2);
  const h = hold / 2;
  return i + easeInOut(clamp01((t - i - h) / (1 - 2 * h)));
};

/** How present an element of frame `scene` is at `coord`; `delay` staggers it. */
const reveal = (coord: number, scene: number, delay: number) => {
  const d = coord - scene;
  const lag = d < 0 ? delay : 1 - delay;
  return clamp01((0.6 - Math.abs(d) - lag * 0.2) / 0.25);
};

type Fx = "rise" | "clip" | "line";
/** Everything belonging to one frame registers itself with these attributes. */
const sc = (scene: number, fx: Fx = "rise", delay = 0) => ({ "data-sc": scene, "data-fx": fx, "data-d": delay });

/** A project card: its real screenshot or labelled illustration, plus name and status. */
function DeckCard({ project }: { project: Project }) {
  return (
    <div className="border border-ink-soft bg-ink-soft p-1.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
      <ProjectVisual project={project} compact sizes="(min-width: 1024px) 28vw, 70vw" />
      <div className="flex items-center justify-between gap-3 px-2 pt-2.5 pb-1">
        <span className="semiwide truncate text-sm font-bold text-card">{project.name}</span>
        <StatusMark status={project.status} tone="ink" />
      </div>
    </div>
  );
}

export function HeroDeck() {
  const [live, setLive] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const cards = DECK.map((slug) => getProject(slug)).filter((p): p is Project => Boolean(p));

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setLive(!query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!live) return;
    const root = rootRef.current;
    const stage = stageRef.current;
    const deck = deckRef.current;
    if (!root || !stage || !deck) return;

    const cardEls = Array.from(deck.querySelectorAll<HTMLElement>("[data-card]"));
    const items = Array.from(stage.querySelectorAll<HTMLElement>("[data-sc]")).map((el) => ({
      el, scene: Number(el.dataset.sc), fx: el.dataset.fx as Fx, delay: Number(el.dataset.d) || 0, last: -1,
    }));

    let W = 1, H = 1;
    const measure = () => {
      const r = stage.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    measure();

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    stage.addEventListener("pointermove", onMove);

    let raf = 0, running = false, visible = true, last = performance.now(), smooth = -1, shown = -1;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const r = root.getBoundingClientRect();
      const travel = r.height - H;
      const p = travel > 0 ? clamp01(-r.top / travel) : 0;
      smooth = smooth < 0 ? p : smooth + (p - smooth) * (1 - Math.exp(-dt * 10));
      const coord = sceneCoord(smooth, SCENES, HOLD);
      const scene = Math.round(coord);
      if (scene !== shown) {
        shown = scene;
        setActive(scene);
      }
      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 4));
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 4));

      // Cards: interpolate between the two nearest frame poses.
      const tall = H > W * 1.05;
      const i = Math.max(0, Math.min(SCENES - 1, Math.floor(coord)));
      const j = Math.min(SCENES - 1, i + 1);
      const f = coord - i;
      const cardW = cardEls[0]?.offsetWidth || 1;
      cardEls.forEach((el, k) => {
        const a = POSES[i][k], b = POSES[j][k];
        const l = (x: number, y: number) => x + (y - x) * f;
        let x = l(a.x, b.x), y = l(a.y, b.y);
        const s = l(a.s, b.s), rot = l(a.r, b.r), o = l(a.o, b.o);
        if (tall) {
          // Portrait: keep the deck in the top part of the stage, above the type.
          x = x * 0.45;
          y = -0.22 + y * 0.35;
        }
        const depth = 0.4 + k * 0.15;
        const px = x * W + pointer.x * 10 * depth;
        const py = y * H + pointer.y * 8 * depth;
        const scale = tall ? s * 0.62 : s * Math.min(1, (W * 0.34) / cardW);
        el.style.transform = `translate(-50%,-50%) translate(${px.toFixed(1)}px,${py.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = o.toFixed(3);
        el.style.zIndex = String(Math.round(l(a.z, b.z) * 10));
      });

      // Type
      for (const it of items) {
        const q = Math.round(reveal(coord, it.scene, it.delay) * 500) / 500;
        if (q === it.last) continue;
        it.last = q;
        const st = it.el.style;
        const dir = coord < it.scene ? 1 : -1;
        st.visibility = q <= 0 ? "hidden" : "";
        if (it.fx === "line") {
          st.transform = `scaleX(${q})`;
          st.opacity = String(Math.min(1, q * 2));
          continue;
        }
        st.opacity = String(q);
        if (it.fx === "clip") {
          const hid = ((1 - q) * 100).toFixed(1);
          st.clipPath = dir > 0 ? `inset(0 0 ${hid}% 0)` : `inset(${hid}% 0 0 0)`;
          st.transform = `translateY(${((1 - q) * 0.4 * dir).toFixed(3)}em)`;
        } else {
          st.transform = `translateY(${((1 - q) * 34 * dir).toFixed(1)}px)`;
          st.filter = q > 0.995 ? "" : `blur(${((1 - q) * 8).toFixed(1)}px)`;
        }
      }
    };

    const start = () => {
      if (running || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(root);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      stage.removeEventListener("pointermove", onMove);
      stage.querySelectorAll<HTMLElement>("[data-sc]").forEach((el) => el.removeAttribute("style"));
    };
  }, [live]);

  const jump = useCallback((i: number) => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;
    const r = root.getBoundingClientRect();
    const travel = r.height - stage.clientHeight;
    window.scrollTo({
      top: window.scrollY + r.top + (i / (SCENES - 1)) * travel,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, []);

  const [first, ...rest] = site.fullName.split(" ");
  const lastName = rest[rest.length - 1] ?? "";
  const middle = rest.slice(0, -1).join(" ");
  const byslug = (slug: string) => cards.find((c) => c.slug === slug);

  /* -------------------------------------------------- the four frames */
  const frames: { content: ReactNode; cards: string[] }[] = [
    {
      cards: ["satquery-ai", "the-insurance-hub"],
      content: (
        <div className="orbit-frame">
          <p {...sc(0, "rise", 0)} className="text-sm font-semibold text-accent-soft">
            {site.role}
          </p>
          <p aria-hidden="true" {...sc(0, "clip", 0.1)} className="scan wide mt-4 text-[clamp(2.6rem,8.4vw,9rem)] leading-[0.84] font-black tracking-[-0.05em] text-card">
            {first}
            <span className="scan block text-accent-soft">{middle ? `${middle} ` : ""}{lastName}</span>
          </p>
          <p {...sc(0, "rise", 0.3)} className="mt-6 max-w-[46ch] text-base leading-relaxed text-card/80 sm:mt-8 sm:text-lg">
            {site.intro}
          </p>
          <ul {...sc(0, "rise", 0.45)} className="mt-8 space-y-1.5 text-sm text-mist">
            {site.availability && (
              <li className="flex items-center gap-2 font-semibold text-card">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {site.availability}
              </li>
            )}
            {visible(site.education) && (
              <li className="hidden sm:list-item">
                <Fill value={site.education} />
              </li>
            )}
          </ul>
        </div>
      ),
    },
    {
      cards: ["navsure", "dravai"],
      content: (
        <div className="orbit-frame">
          <span {...sc(1, "line", 0)} aria-hidden="true" className="block h-[2px] w-24 origin-left bg-accent" />
          <h2 {...sc(1, "clip", 0.1)} className="scan wide mt-6 text-[clamp(3rem,8vw,8.5rem)] leading-[0.86] font-black tracking-[-0.05em] text-card">
            Curious <span className="block">mind.</span>
          </h2>
          <p {...sc(1, "rise", 0.35)} className="mt-8 max-w-[42ch] text-lg leading-relaxed text-card/80">
            I learn by trying ideas on real problems: <span className="font-semibold text-card">NavSure</span> explores
            predicting satellite clock and orbit errors for NavIC, and <span className="font-semibold text-card">dravAI</span> is
            a concept for safer prescription and medication workflows.
          </p>
        </div>
      ),
    },
    {
      cards: ["satquery-ai"],
      content: (
        <div className="orbit-frame orbit-frame-right">
          <span {...sc(2, "line", 0)} aria-hidden="true" className="block h-[2px] w-24 origin-left bg-accent" />
          <h2 {...sc(2, "clip", 0.1)} className="scan wide mt-6 text-[clamp(3rem,7.2vw,7.5rem)] leading-[0.86] font-black tracking-[-0.05em] text-card">
            Intelligent <span className="block">systems.</span>
          </h2>
          <p {...sc(2, "rise", 0.35)} className="mt-8 max-w-[40ch] text-lg leading-relaxed text-card/80">
            Now building <span className="font-semibold text-card">{satquery.name}</span> with Team Chitravits: an agentic AI
            prototype for asking questions of satellite imagery.
          </p>
          <div {...sc(2, "rise", 0.5)} className="mt-8">
            <Link
              href="/#satquery"
              className="group inline-flex items-center gap-3 bg-accent px-6 py-4 font-semibold text-card transition-colors hover:bg-card hover:text-ink"
            >
              Explore SatQuery AI
              <Icon name="arrow-down" size={18} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </Link>
          </div>
        </div>
      ),
    },
    {
      cards: ["the-insurance-hub"],
      content: (
        <div className="orbit-frame">
          <span {...sc(3, "line", 0)} aria-hidden="true" className="block h-[2px] w-24 origin-left bg-accent" />
          <h2 {...sc(3, "clip", 0.1)} className="scan wide mt-6 text-[clamp(3rem,7.6vw,8rem)] leading-[0.86] font-black tracking-[-0.05em] text-card">
            Real-world <span className="block">impact.</span>
          </h2>
          <p {...sc(3, "rise", 0.35)} className="mt-8 max-w-[40ch] text-lg leading-relaxed text-card/80">
            Shipped: The Insurance Hub, a live website for an insurance and investment advisory. Every commit in its
            repository is mine.
          </p>
          <div {...sc(3, "rise", 0.5)} className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/#work" className="inline-flex items-center gap-2 bg-card px-6 py-4 font-semibold text-ink transition-colors hover:bg-accent hover:text-card">
              See all work
              <Icon name="arrow-down" size={18} />
            </Link>
            <SocialLinks tone="ink" className="ml-2" />
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      id="intro"
      ref={rootRef}
      aria-labelledby="hero-title"
      className="on-ink relative bg-ink text-card"
      style={live ? { height: `calc((100svh - 4rem) * ${(1 + (SCENES - 1) * SCENE_SCROLL).toFixed(3)})` } : undefined}
    >
      {/* The page's main heading stays available to assistive tech in every frame. */}
      <h1 id="hero-title" className="sr-only">
        {site.fullName}, {site.role}
      </h1>

      {live ? (
        <div ref={stageRef} className="orbit-live sticky top-16 h-[calc(100svh-4rem)] overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(236,230,217,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(236,230,217,0.045)_1px,transparent_1px)] bg-[size:96px_96px]" />

          {/* The deck of real project cards */}
          <div ref={deckRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
            {cards.map((project) => (
              <div
                key={project.slug}
                data-card={project.slug}
                className="absolute top-1/2 left-1/2 w-[min(30rem,70vw)] will-change-transform"
                style={{ transform: "translate(-50%,-50%) translate(26vw,0) scale(0.9)" }}
              >
                <DeckCard project={project} />
              </div>
            ))}
          </div>

          <div className="relative mx-auto h-full max-w-[90rem] px-4 sm:px-8 lg:px-12">
            {frames.map((f, i) => (
              <div key={i} className="pointer-events-none absolute inset-x-4 bottom-[6%] z-50 sm:inset-x-8 lg:inset-x-12 lg:top-0 lg:bottom-0 lg:flex lg:items-center">
                <div className="pointer-events-auto w-full">{f.content}</div>
              </div>
            ))}
          </div>

          <nav aria-label="Introduction frames" className="orbit-nav absolute top-1/2 right-8 z-50 hidden -translate-y-1/2 text-xs text-mist sm:flex">
            {NAV.map((label, i) => (
              <button key={label} type="button" onClick={() => jump(i)} aria-current={i === active ? "step" : undefined}>
                <span className="orbit-lab">{label}</span>
                <span className="orbit-tick" />
              </button>
            ))}
          </nav>

          <div aria-hidden="true" className="absolute bottom-6 left-1/2 z-50 hidden -translate-x-1/2 items-center gap-3 text-xs text-mist lg:flex" style={{ opacity: active === 0 ? 1 : 0, transition: "opacity .4s" }}>
            <span className="relative h-8 w-px overflow-hidden bg-card/15">
              <span className="scroll-cue absolute inset-0 bg-accent" />
            </span>
            Scroll
          </div>
        </div>
      ) : (
        /* Reduced motion and no JavaScript: the same frames, stacked, each with its cards. */
        <div className="mx-auto max-w-[90rem] space-y-24 px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
          {frames.map((f, i) => (
            <div key={i} className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">{f.content}</div>
              <div aria-hidden="true" className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                {f.cards.map((slug) => {
                  const project = byslug(slug);
                  return project ? <DeckCard key={slug} project={project} /> : null;
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

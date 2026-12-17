"use client";

/**
 * A tiny scroll-progress engine.
 *
 * Registered elements get a CSS custom property `--p` between 0 and 1
 * describing where they are in the viewport. CSS turns that number into
 * motion with transforms and opacity only, so:
 *
 * - progress is derived from position, never from "has this fired yet",
 *   so scrolling up plays every effect backwards naturally;
 * - nothing is hidden by default: without JavaScript, or with
 *   prefers-reduced-motion, `--p` is never written and the CSS falls back
 *   to each effect's resting state;
 * - one passive scroll listener and one rAF per frame serve every element,
 *   and an IntersectionObserver skips elements that are off screen.
 */

export type ScrollMode =
  /** 0 when the element's top meets the viewport bottom, 1 when its bottom leaves the top. */
  | "cross"
  /** 0 when the top meets the viewport bottom, 1 when the top reaches 25% from the top. */
  | "enter"
  /** For tall sections with a sticky child: 0 when the top hits the top, 1 when the bottom hits the bottom. */
  | "pin"
  /** For the first screen: 0 at rest, 1 once the element has scrolled fully out. */
  | "exit";

type Entry = {
  el: HTMLElement;
  mode: ScrollMode;
  onProgress?: (p: number) => void;
  visible: boolean;
  last: number;
};

const entries = new Set<Entry>();
let observer: IntersectionObserver | null = null;
let scheduled = false;
let listening = false;

function clamp01(n: number) {
  return n < 0 ? 0 : n > 1 ? 1 : n;
}

function progressFor(entry: Entry): number {
  const r = entry.el.getBoundingClientRect();
  const vh = window.innerHeight || 1;
  switch (entry.mode) {
    case "cross":
      return clamp01((vh - r.top) / (vh + r.height));
    case "enter":
      return clamp01((vh - r.top) / (vh * 0.75));
    case "pin": {
      const span = r.height - vh;
      return span <= 0 ? 0 : clamp01(-r.top / span);
    }
    case "exit":
      return clamp01(-r.top / Math.max(r.height, 1));
  }
}

function update(entry: Entry) {
  const p = progressFor(entry);
  if (Math.abs(p - entry.last) < 0.0005) return;
  entry.last = p;
  entry.el.style.setProperty("--p", p.toFixed(4));
  entry.onProgress?.(p);
}

function frame() {
  scheduled = false;
  entries.forEach((entry) => {
    if (entry.visible) update(entry);
  });
}

function schedule() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(frame);
}

function startListening() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  observer = new IntersectionObserver(
    (records) => {
      records.forEach((record) => {
        entries.forEach((entry) => {
          if (entry.el === record.target) {
            entry.visible = record.isIntersecting;
            if (entry.visible) update(entry);
          }
        });
      });
    },
    { rootMargin: "25% 0px 25% 0px" },
  );
}

function stopListening() {
  if (!listening || entries.size > 0) return;
  listening = false;
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
  observer?.disconnect();
  observer = null;
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Start tracking an element. Returns a cleanup function.
 * Does nothing when the visitor prefers reduced motion, unless `force`
 * is set (used for state that is not motion, such as which project is active).
 */
export function trackScroll(
  el: HTMLElement,
  mode: ScrollMode,
  onProgress?: (p: number) => void,
  force = false,
): () => void {
  if (!force && prefersReducedMotion()) return () => {};
  startListening();
  const entry: Entry = { el, mode, onProgress, visible: true, last: -1 };
  entries.add(entry);
  update(entry);
  observer?.observe(el);
  return () => {
    observer?.unobserve(el);
    entries.delete(entry);
    el.style.removeProperty("--p");
    stopListening();
  };
}

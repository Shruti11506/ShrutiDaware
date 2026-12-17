"use client";

import { prefersReducedMotion } from "./scroll";

/**
 * Precise in-page navigation.
 *
 * The header is sticky, so a section's top must land just below it. CSS
 * `scroll-padding-top` handles native anchor jumps; this helper does the
 * same for script-driven scrolling, reading the same value.
 */
function headerOffset(): number {
  const value = getComputedStyle(document.documentElement).scrollPaddingTop;
  const px = parseFloat(value);
  return Number.isFinite(px) ? px : 88;
}

/** Ids that mean "the very top of the page". */
const TOP_IDS = new Set(["", "top", "main", "intro"]);

export function sectionTop(id: string): number | null {
  if (TOP_IDS.has(id)) return 0;
  const el = document.getElementById(id);
  if (!el) return null;
  // A section can fine-tune where it lands with CSS scroll-margin-top.
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  return Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset() - margin);
}

/**
 * Scroll to a section by id. Smooth for clicks (unless reduced motion is
 * preferred), instant otherwise. Focus moves to the section for keyboard
 * and screen-reader users without causing a second scroll.
 */
export function scrollToSection(id: string, { smooth = true }: { smooth?: boolean } = {}): boolean {
  const top = sectionTop(id);
  if (top === null) return false;
  window.scrollTo({ top, behavior: smooth && !prefersReducedMotion() ? "smooth" : "auto" });

  const target = TOP_IDS.has(id) ? document.getElementById("main") : document.getElementById(id);
  if (target) {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
  return true;
}

/** Resolves after fonts have loaded and layout has had two frames to settle. */
export async function layoutSettled(): Promise<void> {
  try {
    await document.fonts?.ready;
  } catch {
    /* fonts API unavailable: carry on */
  }
  await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}

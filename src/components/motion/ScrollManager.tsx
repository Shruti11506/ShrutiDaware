"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { layoutSettled, scrollToSection } from "@/lib/navigate";

const STORAGE_KEY = "scroll-positions";

function readPositions(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function savePosition(path: string, y: number) {
  try {
    const all = readPositions();
    all[path] = Math.round(y);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    /* storage unavailable: nothing to restore later */
  }
}

/**
 * Owns where the page sits on load and how in-page links behave.
 *
 * Why this exists: the browser's automatic scroll restoration used to put
 * the visitor back wherever they had been (often inside the tall SatQuery
 * section) on every refresh, and a leftover #hash in the address bar did
 * the same. Pinned sections also change height once JavaScript runs, so a
 * restored or hashed position could land in the wrong place.
 *
 * Rules:
 * - A normal load or refresh opens at the top, on the introduction.
 * - A link that explicitly carries a #section (shared link, or "/#work"
 *   from a case-study page) scrolls to that section once layout settles.
 * - Back and forward restore the visitor's previous position.
 * - Clicking an in-page link scrolls precisely below the sticky header
 *   and does not write the hash, so refreshing afterwards returns to top.
 */
export function ScrollManager() {
  const pathname = usePathname();
  const firstLoad = useRef(true);
  const userScrolled = useRef(false);

  // Take over scroll restoration and remember positions for back/forward.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const mark = () => {
      userScrolled.current = true;
    };
    const save = () => savePosition(location.pathname, window.scrollY);
    window.addEventListener("wheel", mark, { passive: true });
    window.addEventListener("touchstart", mark, { passive: true });
    window.addEventListener("keydown", mark);
    window.addEventListener("pagehide", save);
    return () => {
      window.removeEventListener("wheel", mark);
      window.removeEventListener("touchstart", mark);
      window.removeEventListener("keydown", mark);
      window.removeEventListener("pagehide", save);
    };
  }, []);

  // Decide the starting position for each page view.
  useEffect(() => {
    let cancelled = false;
    userScrolled.current = false;
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const isHistory = firstLoad.current && nav?.type === "back_forward";
    const hash = decodeURIComponent(location.hash.slice(1));
    const wasFirst = firstLoad.current;
    firstLoad.current = false;

    const place = () => {
      if (cancelled || userScrolled.current) return;
      if (isHistory) {
        const y = readPositions()[location.pathname];
        window.scrollTo({ top: y ?? 0, behavior: "auto" });
      } else if (hash) {
        scrollToSection(hash, { smooth: false });
      } else if (wasFirst) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    };

    // Place once layout has settled, then once more after pinned sections
    // have measured themselves, unless the visitor has started scrolling.
    layoutSettled().then(place);
    const late = window.setTimeout(place, 350);
    return () => {
      cancelled = true;
      window.clearTimeout(late);
    };
  }, [pathname]);

  // In-page links: precise offset, no hash written, no route change.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const id = decodeURIComponent(url.hash.slice(1));
      event.preventDefault();
      // Let any menu that is closing release the page first.
      requestAnimationFrame(() => {
        if (scrollToSection(id)) {
          history.replaceState(history.state, "", location.pathname + location.search);
        }
      });
    };
    // Capture phase, so this runs before Next.js <Link> handles the click.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

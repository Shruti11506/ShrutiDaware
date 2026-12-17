"use client";

import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";
import { trackScroll, type ScrollMode } from "@/lib/scroll";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Tag = "div" | "section" | "header" | "footer" | "article" | "li" | "ol" | "aside";

/**
 * Wraps content in an element whose `--p` custom property follows scroll.
 * Children read `var(--p)` in CSS (see the motion utilities in globals.css).
 */
export function ScrollScene({
  as = "div",
  mode = "cross",
  className,
  style,
  children,
  ...rest
}: {
  as?: Tag;
  mode?: ScrollMode;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  id?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    if (!ref.current) return;
    return trackScroll(ref.current, mode);
  }, [mode]);

  const Component = as as "div";
  return (
    <Component
      ref={ref as RefObject<HTMLDivElement>}
      className={className}
      style={style}
      data-scroll={mode}
      {...rest}
    >
      {children}
    </Component>
  );
}

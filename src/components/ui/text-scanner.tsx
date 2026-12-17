import type { CSSProperties, ElementType, ReactNode } from "react";

/**
 * TextScanner: a light band sweeps back and forth across the text while the
 * rest sits slightly dimmed. Adapted from the "animated-text-10" component,
 * without its cursor line, and in CSS rather than the `motion` package, so it
 * adds no dependency and also works before JavaScript loads.
 *
 * The colour comes from the surrounding text colour token automatically
 * (see `.scan` in globals.css); pass `color` to override it. Reduced motion
 * shows plain, solid text.
 */
export function TextScanner({
  as: Tag = "span",
  children,
  className = "",
  color,
  duration,
  style,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Any CSS colour; defaults to the surrounding text colour token. */
  color?: string;
  /** Seconds for one sweep. Default 2.6. */
  duration?: number;
  style?: CSSProperties;
}) {
  return (
    <Tag
      className={`scan ${className}`}
      style={{
        ...style,
        ...(color ? { ["--scan-color" as string]: color } : {}),
        ...(duration ? { ["--scan-duration" as string]: `${duration}s` } : {}),
      }}
    >
      {children}
    </Tag>
  );
}

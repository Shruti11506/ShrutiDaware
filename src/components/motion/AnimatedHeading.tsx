import type { CSSProperties } from "react";

type Level = "h1" | "h2" | "h3" | "p";

/**
 * Splits text into words that reveal one after another.
 *
 * - `reveal="load"` plays once when the page loads (used in the hero).
 * - `reveal="scroll"` is driven by the nearest ScrollScene's `--p`, so the
 *   words build up as you scroll down and un-build as you scroll back up.
 *
 * Without JavaScript or with reduced motion every word sits in its final,
 * fully visible position. Screen readers get the plain text.
 */
export function AnimatedHeading({
  text,
  as = "h2",
  reveal = "scroll",
  className = "",
  id,
  style,
  delay = 0,
}: {
  text: string;
  as?: Level;
  reveal?: "load" | "scroll";
  className?: string;
  id?: string;
  style?: CSSProperties;
  /** Load reveals only: offset in word steps. */
  delay?: number;
}) {
  const Tag = as;
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <Tag
      id={id}
      className={`${reveal === "load" ? "reveal-load" : "reveal-scroll"} ${as === "p" ? "" : "scan-words"} ${className}`}
      style={{ ...style, ["--n" as string]: words.length }}
    >
      {words.map((word, i) => (
        <span key={i}>
          <span className="rw" aria-hidden="true">
            <span className="rw-in" style={{ ["--i" as string]: i + delay }}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </Tag>
  );
}

/**
 * Bare word spans for custom compositions (for example a multi-line hero
 * where each line moves separately). Wrap in an element with
 * `reveal-load` or `reveal-scroll`, and give the accessible text elsewhere.
 */
export function Words({ text, start = 0 }: { text: string; start?: number }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="rw">
            <span className="rw-in" style={{ ["--i" as string]: start + i }}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

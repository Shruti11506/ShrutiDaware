import type { ReactNode } from "react";
import type { Maybe } from "@/content/types";
import { site } from "@/content/site";
import { isTodo, shows } from "@/lib/todo";

/** True when a slot has real content, or a placeholder that should be shown. */
export function visible(value: unknown): boolean {
  return shows(value, site.showPlaceholders);
}

/** A dashed marker for content that still needs to be supplied. */
export function Placeholder({
  hint,
  tone = "paper",
  className = "",
}: {
  hint: string;
  tone?: "paper" | "ink";
  className?: string;
}) {
  if (!site.showPlaceholders) return null;
  const colours =
    tone === "ink"
      ? "border-mist/70 text-mist"
      : "border-graphite/50 text-graphite";
  return (
    <span
      className={`inline-flex max-w-full items-baseline gap-1.5 rounded-[3px] border border-dashed px-2 py-0.5 text-[0.8125rem] leading-snug font-normal ${colours} ${className}`}
      style={{ fontVariationSettings: '"wdth" 100' }}
    >
      <span className="font-semibold whitespace-nowrap">To add:</span>
      <span>{hint}</span>
    </span>
  );
}

/**
 * Renders real content, or a placeholder for a gap.
 * Pass `render` to wrap real content in custom markup.
 */
export function Fill<T>({
  value,
  render,
  tone,
  className,
}: {
  value: Maybe<T> | undefined;
  render?: (value: T) => ReactNode;
  tone?: "paper" | "ink";
  className?: string;
}) {
  if (value === undefined) return null;
  if (isTodo(value)) {
    return <Placeholder hint={value.__todo} tone={tone} className={className} />;
  }
  return <>{render ? render(value) : String(value)}</>;
}

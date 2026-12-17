import type { Maybe, Todo } from "@/content/types";

/** Mark a piece of content that still needs to be supplied. */
export function todo(hint: string): Todo {
  return { __todo: hint };
}

export function isTodo(value: unknown): value is Todo {
  return typeof value === "object" && value !== null && "__todo" in value;
}

/** Returns the real value, or undefined when it is still a placeholder. */
export function filled<T>(value: Maybe<T> | undefined): T | undefined {
  if (value === undefined || isTodo(value)) return undefined;
  return value;
}

/**
 * Whether a slot should render at all: real content always does,
 * placeholders only while `site.showPlaceholders` is on.
 */
export function shows(value: unknown, showPlaceholders: boolean): boolean {
  if (value === undefined) return false;
  return !isTodo(value) || showPlaceholders;
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href) || href.startsWith("mailto:");
}

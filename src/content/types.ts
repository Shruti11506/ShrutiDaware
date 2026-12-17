/**
 * Shared content model for the whole site.
 *
 * Anything you have not supplied yet is written as `todo("what to add")`.
 * While `site.showPlaceholders` is true, those render as dashed
 * "To add" markers so nothing slips through; set it to false before
 * publishing and any remaining gaps are hidden instead of shown.
 */

export type Todo = { readonly __todo: string };

/** A value that is either real content or a clearly marked gap. */
export type Maybe<T> = T | Todo;

export type Link = {
  label: string;
  href: string;
};

export type SocialKey = "github" | "linkedin" | "email";

export type SiteConfig = {
  name: string;
  /** Full legal name, used once as an identity element in the hero. */
  fullName: string;
  /** Short availability note in the hero. Leave undefined to hide. */
  availability?: string;
  /** Short name used in the header mark. */
  shortName: string;
  role: string;
  location?: Maybe<string>;
  education: Maybe<string>;
  /** Full canonical URL once deployed, e.g. https://shrutidaware.dev */
  url: string;
  headline: string;
  intro: string;
  /** Path under /public (e.g. "/resume.pdf") or a full URL. */
  resumeUrl: Maybe<string>;
  socials: Record<SocialKey, Maybe<string>>;
  about: {
    lead: string;
    paragraphs: string[];
    currently: Maybe<string>[];
  };
  contact: {
    heading: string;
    body: string;
  };
  /** Show "To add" markers for missing content. Turn off before launch. */
  showPlaceholders: boolean;
};

export type ProjectStatus = "deployed" | "prototype" | "concept";

export type ProjectVisualKind = "gnss" | "prescription" | "website" | "satellite";

export type ProjectImage = {
  /** Path under /public, e.g. "/projects/navsure/overview.png" */
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  status: ProjectStatus;
  /** Shown next to the status, e.g. "2026" or "2025–26". */
  year: Maybe<string>;
  /** One or two sentences for the home page. */
  summary: string;
  problem: string;
  /** What you personally did. Be specific: modules, decisions, ownership. */
  contribution: Maybe<string>;
  /** Only list technologies you can confirm the project uses. */
  stack: Maybe<string[]>;
  /** Implementation details that are actually built. */
  highlights: Maybe<string[]>;
  /** Ideas or features that are designed but not built yet. */
  planned?: string[];
  team?: Maybe<string>;
  links: {
    live?: Maybe<string>;
    repo?: Maybe<string>;
  };
  /** Real screenshot. When absent, an illustration is drawn instead. */
  image?: ProjectImage;
  /** Extra real screenshots shown on the case-study page. */
  gallery?: ProjectImage[];
  /** Who the project is for. */
  audience?: string;
  /** Design or engineering decisions worth explaining. */
  decisions?: string[];
  visual: ProjectVisualKind;
  /** Featured projects get their own story on the home page. */
  featured?: boolean;
};

export type Skill = {
  name: string;
  /** One honest line: where this skill comes from or where it is used. */
  note: string;
  /** Slug of a project that uses it, if verified. */
  project?: string;
};

export type SkillGroup = {
  title: string;
  note: string;
  items: Maybe<Skill>[];
};

export type ExperienceKind =
  | "hackathon"
  | "community"
  | "leadership"
  | "recognition"
  | "arts"
  | "education";

export type ExperienceEntry = {
  /** Leave undefined when no verified date exists. */
  period?: Maybe<string>;
  title: Maybe<string>;
  organisation: Maybe<string>;
  kind: ExperienceKind;
  /** What you did and what came out of it. No invented rankings. */
  detail?: Maybe<string>;
  /** Short highlighted result, only when verifiable. */
  result?: string;
  link?: Link;
};

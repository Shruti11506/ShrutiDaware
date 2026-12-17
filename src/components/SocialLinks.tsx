import { site } from "@/content/site";
import { filled } from "@/lib/todo";
import { Icon, type IconName } from "./Icon";
import { Placeholder } from "./Placeholder";

type Key = "github" | "linkedin" | "email";

const meta: Record<Key, { label: string; icon: IconName }> = {
  github: { label: "GitHub", icon: "github" },
  linkedin: { label: "LinkedIn", icon: "linkedin" },
  email: { label: "Email", icon: "mail" },
};

export function socialHref(key: Key): string | undefined {
  const value = filled(site.socials[key]);
  if (!value) return undefined;
  return key === "email" && !value.startsWith("mailto:") ? `mailto:${value}` : value;
}

/** Icon + label links. Missing links show a placeholder instead. */
export function SocialLinks({
  keys = ["github", "linkedin"],
  tone = "paper",
  className = "",
}: {
  keys?: Key[];
  tone?: "paper" | "ink";
  className?: string;
}) {
  const hover = tone === "ink" ? "hover:text-accent-soft" : "hover:text-ink";
  const base = tone === "ink" ? "text-paper" : "text-graphite";

  return (
    <ul className={`flex flex-wrap items-center gap-x-6 gap-y-2 ${className}`}>
      {keys.map((key) => {
        const href = socialHref(key);
        const { label, icon } = meta[key];
        if (!href) {
          return (
            <li key={key}>
              <Placeholder hint={`${label} link`} tone={tone} />
            </li>
          );
        }
        const external = key !== "email";
        return (
          <li key={key}>
            <a
              href={href}
              className={`group inline-flex items-center gap-2 text-sm font-medium transition-colors ${base} ${hover}`}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon name={icon} size={18} />
              <span>{label}</span>
              {external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

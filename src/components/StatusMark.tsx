import type { ProjectStatus } from "@/content/types";

const labels: Record<ProjectStatus, { label: string; title: string }> = {
  deployed: { label: "Deployed", title: "Live and in use" },
  prototype: { label: "Prototype", title: "Working prototype, not a finished product" },
  concept: { label: "Concept", title: "An idea in design, not a built product" },
};

const styles: Record<"paper" | "ink", Record<ProjectStatus, string>> = {
  paper: {
    deployed: "bg-accent-soft border-ink text-ink",
    prototype: "border-ink text-ink",
    concept: "border-dashed border-graphite text-graphite",
  },
  ink: {
    deployed: "bg-accent-soft border-accent-soft text-ink",
    prototype: "border-paper/70 text-paper",
    concept: "border-dashed border-mist text-mist",
  },
};

/** Says honestly what stage a project is at. */
export function StatusMark({
  status,
  tone = "paper",
  className = "",
}: {
  status: ProjectStatus;
  tone?: "paper" | "ink";
  className?: string;
}) {
  const s = labels[status];
  return (
    <span
      title={s.title}
      className={`inline-flex items-center border px-2.5 py-1 text-xs font-semibold ${styles[tone][status]} ${className}`}
    >
      {s.label}
    </span>
  );
}

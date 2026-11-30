import type { ReactNode } from "react";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
};

export function SectionHeader({ eyebrow, title, description, action }: SectionHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
      <div className="space-y-4 max-w-[44ch]">
        <p className="label-mono text-muted">{eyebrow}</p>
        <h2
          className="font-display tracking-tight leading-[0.98] text-balance"
          style={{ fontSize: "var(--text-h2)" }}
        >
          {title}
        </h2>
        {description && <p className="text-muted text-pretty">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

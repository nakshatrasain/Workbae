import type { ReactNode } from "react";

export function SectionHeader({
  eyebrow,
  title,
  lead,
  id,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <header className={className} data-reveal>
      <p className="eyebrow flex items-center gap-2">
        <span aria-hidden className="rule-30 !w-3 opacity-70" />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-2 text-display-2 text-ink">
        {title}
      </h2>
      {lead && <p className="mt-3 max-w-[52ch] text-md text-ink-2">{lead}</p>}
    </header>
  );
}

import type { ReactNode } from "react";

const tagClass =
  "inline-flex items-center gap-1 border-2 border-line px-2 py-1.5 font-mono text-tag font-semibold uppercase text-ink shadow-hard-xs [overflow-wrap:anywhere]";

export function TechTag({
  children,
  highlight = false,
}: {
  children: ReactNode;
  highlight?: boolean;
}) {
  return (
    <li className={`${tagClass} ${highlight ? "bg-highlight" : "bg-surface"}`}>
      {children}
    </li>
  );
}

export function TagList({
  tags,
  highlightFirst = false,
  className = "",
}: {
  tags: string[];
  highlightFirst?: boolean;
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag, i) => (
        <TechTag key={tag} highlight={highlightFirst && i === 0}>
          {tag}
        </TechTag>
      ))}
    </ul>
  );
}

export const chipClass = `${tagClass} bg-surface press focus-ring aria-pressed:bg-ink aria-pressed:text-surface`;

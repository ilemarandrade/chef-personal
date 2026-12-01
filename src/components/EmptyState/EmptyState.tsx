import type { ReactNode } from "react";

interface Props {
  glyph?: string;
  title: string;
  text: string;
  action?: ReactNode;
}

export default function EmptyState({ glyph = "0", title, text, action }: Props) {
  return (
    <div className="grid justify-items-start gap-3 border-3 border-dashed border-line bg-surface p-6 text-ink">
      <span
        aria-hidden
        className="grid size-12 place-items-center border-3 border-line bg-surface-alt font-display text-h3 font-extrabold"
      >
        {glyph}
      </span>
      <h3 className="font-display text-h4 font-bold">{title}</h3>
      <p className="max-w-[48ch] text-ink-muted">{text}</p>
      {action}
    </div>
  );
}

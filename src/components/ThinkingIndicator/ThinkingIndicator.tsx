interface Props {
  label: string;
  /** Pasos totales y paso actual (0-based). */
  total: number;
  current: number;
  detail: string;
}

export default function ThinkingIndicator({ label, total, current, detail }: Props) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-4 border-3 border-line bg-surface p-4 text-ink shadow-hard-sm"
    >
      <div aria-hidden className="flex gap-1.5">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`size-[18px] border-2 border-line ${
              i < current
                ? "bg-ink"
                : i === current
                  ? "bg-primary motion-safe:animate-blink"
                  : "bg-surface"
            }`}
          />
        ))}
      </div>
      <p className="min-w-0">
        <span className="block font-mono text-label font-semibold uppercase">
          {label}
        </span>
        <span className="text-small font-medium text-ink-muted">{detail}</span>
      </p>
    </div>
  );
}

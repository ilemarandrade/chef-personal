interface Step {
  title?: string;
  text: string;
}

export default function StepList({
  steps,
  quiet = false,
}: {
  steps: Step[];
  quiet?: boolean;
}) {
  return (
    <ol className="grid gap-4">
      {steps.map(({ title, text }, i) => (
        <li key={text} className="grid grid-cols-[auto_1fr] items-start gap-4">
          <span
            aria-hidden
            className={`grid place-items-center border-3 border-line font-display font-extrabold ${
              quiet
                ? "size-8 bg-surface text-body text-ink"
                : "size-10 bg-primary text-h4 text-on-primary"
            }`}
          >
            {i + 1}
          </span>
          <p className="pt-1">
            {title && <strong className="block font-bold">{title}</strong>}
            {text}
          </p>
        </li>
      ))}
    </ol>
  );
}

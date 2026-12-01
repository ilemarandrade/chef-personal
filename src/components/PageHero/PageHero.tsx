interface Props {
  eyebrow: string;
  title: string;
  lead?: string;
  /** "display" para el título grande de página, "h1" para páginas internas. */
  size?: "display" | "h1";
}

export default function PageHero({ eyebrow, title, lead, size = "display" }: Props) {
  return (
    <section className="grid gap-5 pt-12 pb-8 sm:pt-16 sm:pb-10">
      <p className="font-mono text-label font-semibold uppercase text-primary-text">
        {eyebrow}
      </p>
      <h1
        className={
          size === "display"
            ? "font-display text-display font-extrabold [font-variation-settings:'wdth'_85]"
            : "font-display text-h1 font-extrabold"
        }
      >
        {title}
      </h1>
      {lead && <p className="max-w-[60ch] text-body-lg text-fg-muted">{lead}</p>}
    </section>
  );
}

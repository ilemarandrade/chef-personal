import type { ReactNode } from "react";

interface Props {
  code: string;
  title: string;
  text: string;
  actions?: ReactNode;
}

export default function ErrorMessage({ code, title, text, actions }: Props) {
  return (
    <div
      role="alert"
      className="grid grid-cols-[auto_1fr] border-3 border-line bg-error-soft text-ink shadow-hard-error"
    >
      <span
        aria-hidden
        className="grid w-14 place-items-start justify-center border-r-3 border-line bg-error pt-4 font-display text-h3 font-extrabold text-on-error"
      >
        !
      </span>
      <div className="grid min-w-0 gap-2 p-4">
        <p className="font-mono text-label font-semibold uppercase text-error-text">
          {code}
        </p>
        <h3 className="font-display text-h4 font-bold">{title}</h3>
        <p>{text}</p>
        {actions && <div className="mt-2 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </div>
  );
}

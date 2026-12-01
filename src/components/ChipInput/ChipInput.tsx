import useTranslation from "@/hooks/useTranslation";
import { useState, type KeyboardEvent } from "react";

export interface Chip {
  label: string;
  qty?: string;
  unsure?: boolean;
  added?: boolean;
}

interface Props {
  label: string;
  placeholder: string;
  items: Chip[];
  onChange: (items: Chip[]) => void;
  disabled?: boolean;
}

export default function ChipInput({ label, placeholder, items, onChange, disabled }: Props) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState("");
  const [announcement, setAnnouncement] = useState("");

  const add = () => {
    const value = draft.trim().replace(/,$/, "");
    setDraft("");
    if (!value || items.some((i) => i.label.toLowerCase() === value.toLowerCase())) return;
    onChange([...items, { label: value, added: true }]);
    setAnnouncement(`${t("chef.added")} ${value}`);
  };

  const remove = (index: number) => {
    setAnnouncement(`${t("chef.removed")} ${items[index].label}`);
    onChange(items.filter((_, i) => i !== index));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add();
    } else if (e.key === "Backspace" && !draft && items.length) {
      remove(items.length - 1);
    }
  };

  return (
    <div className="grid gap-2">
      <label htmlFor="chip-input" className="font-mono text-label font-semibold uppercase">
        {label}
      </label>
      <div
        aria-disabled={disabled || undefined}
        className={`flex min-h-15 flex-wrap items-center gap-2 border-3 p-2 transition-shadow duration-150 ${
          disabled
            ? "disabled-control"
            : "border-line bg-surface hover:shadow-hard-xs focus-within:shadow-hard-sm focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-focus"
        }`}
      >
        {items.map(({ label: text, qty, unsure, added }, i) => (
          <span
            key={text}
            className={`inline-flex items-center gap-1.5 border-2 py-1 pr-1 pl-2.5 text-small font-semibold shadow-hard-xs ${
              unsure ? "border-dashed" : ""
            } border-line text-ink ${added ? "bg-highlight" : "bg-surface-alt"}`}
          >
            {text}
            {qty && <span className="font-mono text-tag">×{qty}</span>}
            {unsure && <span aria-hidden>?</span>}
            <button
              type="button"
              disabled={disabled}
              aria-label={`${t("chef.remove")} ${text}`}
              onClick={() => remove(i)}
              className="grid size-6 place-items-center font-bold hover:bg-error hover:text-on-error active:bg-ink active:text-surface focus-ring"
            >
              ✕
            </button>
          </span>
        ))}
        <input
          id="chip-input"
          value={draft}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={add}
          className="min-h-9 min-w-32 flex-1 bg-transparent px-1 text-ink outline-none placeholder:text-ink-muted"
        />
      </div>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}

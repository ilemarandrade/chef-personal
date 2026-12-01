import useTranslation from "@/hooks/useTranslation";
import { useState, type KeyboardEvent, type ReactElement } from "react";
import { MonitorIcon, MoonIcon, SunIcon } from "../Icons";

type Theme = "light" | "dark" | "system";

const OPTIONS: { value: Theme; labelKey: string; Icon: () => ReactElement }[] = [
  { value: "light", labelKey: "nav.light", Icon: SunIcon },
  { value: "dark", labelKey: "nav.dark", Icon: MoonIcon },
  { value: "system", labelKey: "nav.system", Icon: MonitorIcon },
];

const applyTheme = (theme: Theme) => {
  if (theme === "system") {
    delete document.documentElement.dataset.theme;
    localStorage.removeItem("theme");
  } else {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }
};

export default function ThemeToggle({ labeled = false }: { labeled?: boolean }) {
  const { t } = useTranslation();
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : "system";
  });

  const select = (value: Theme) => {
    setTheme(value);
    applyTheme(value);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const index = OPTIONS.findIndex((o) => o.value === theme);
    const next = OPTIONS[(index + step + OPTIONS.length) % OPTIONS.length];
    select(next.value);
    (e.currentTarget.children[OPTIONS.indexOf(next)] as HTMLElement).focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={t("nav.theme")}
      onKeyDown={onKeyDown}
      className="inline-flex divide-x-2 divide-line border-3 border-line bg-surface text-ink shadow-hard-xs"
    >
      {OPTIONS.map(({ value, labelKey, Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={theme === value}
          aria-label={labeled ? undefined : t(labelKey)}
          tabIndex={theme === value ? 0 : -1}
          onClick={() => select(value)}
          className="inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 px-2.5 font-mono text-small font-semibold hover:bg-highlight active:bg-primary aria-checked:bg-ink aria-checked:text-surface focus-ring"
        >
          <Icon />
          {labeled && <span>{t(labelKey)}</span>}
        </button>
      ))}
    </div>
  );
}

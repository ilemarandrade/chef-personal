import useTranslation, { type Language } from "@/hooks/useTranslation";

const LANGUAGES: { locale: Language; short: string; name: string }[] = [
  { locale: "es", short: "ES", name: "Español" },
  { locale: "en", short: "EN", name: "English" },
];

const optionClass =
  "grid min-h-10 min-w-12 place-items-center px-2.5 font-mono text-small font-semibold";

export default function LanguageSwitch() {
  const { t, language, setLanguage } = useTranslation();
  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      className="inline-flex divide-x-2 divide-line border-3 border-line bg-surface text-ink shadow-hard-xs"
    >
      {LANGUAGES.map(({ locale, short, name }) => (
        <button
          key={locale}
          type="button"
          lang={locale}
          aria-label={name}
          aria-pressed={locale === language}
          onClick={() => setLanguage(locale)}
          className={`${optionClass} hover:bg-highlight active:bg-primary aria-pressed:bg-ink aria-pressed:text-surface focus-ring`}
        >
          {short}
        </button>
      ))}
    </div>
  );
}

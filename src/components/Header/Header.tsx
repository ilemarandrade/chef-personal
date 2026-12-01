import useTranslation from "@/hooks/useTranslation";
import LanguageSwitch from "../LanguageSwitch";
import ThemeToggle from "../ThemeToggle";

export default function Header() {
  const { t } = useTranslation();
  return (
    <header className="sticky top-0 z-30 border-b-4 border-line bg-surface text-ink shadow-hard-md">
      <div className="mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-8 lg:px-12">
        <p className="border-3 border-line bg-primary px-3 py-1.5 font-display text-h4 font-extrabold text-on-primary">
          {t("chef.name")}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <LanguageSwitch />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

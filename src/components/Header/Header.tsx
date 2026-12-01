import useTranslation from "@/hooks/useTranslation";
import { useEffect, useState } from "react";
import { buttonClass } from "../Button";
import { CloseIcon, MenuIcon } from "../Icons";
import LanguageSwitch from "../LanguageSwitch";
import ThemeToggle from "../ThemeToggle";

export default function Header() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-30 border-b-4 border-line bg-surface text-ink shadow-hard-md">
      <div className="mx-auto flex w-full max-w-page items-center justify-between gap-x-6 px-4 py-3 sm:px-8 lg:px-12">
        <p className="border-3 border-line bg-primary px-3 py-1.5 font-display text-h4 font-extrabold text-on-primary">
          {t("chef.name")}
        </p>

        <div className="hidden items-center gap-3 sm:flex">
          <LanguageSwitch />
          <ThemeToggle />
        </div>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
          className={`${buttonClass("secondary", "min-h-11 !px-3.5 !py-2")} sm:hidden`}
        >
          {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          {isMenuOpen ? t("nav.close") : t("nav.menu")}
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="grid gap-4 border-t-4 border-line bg-surface p-4 shadow-hard-lg sm:hidden"
        >
          <div className="flex flex-wrap items-center gap-3">
            <LanguageSwitch />
            <ThemeToggle labeled />
          </div>
        </div>
      )}
    </header>
  );
}

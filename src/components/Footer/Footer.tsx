import useTranslation from "@/hooks/useTranslation";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="mt-16 border-t-4 border-line bg-surface text-ink">
      <div className="mx-auto w-full max-w-page px-4 py-6 text-small font-medium sm:px-8 lg:px-12">
        {t("app.footer")}
      </div>
    </footer>
  );
}

import Button from "@/components/Button";
import ErrorMessage from "@/components/ErrorMessage";
import useTranslation from "@/hooks/useTranslation";
import type { UploadError } from "@/pages/ChefPage/types";

interface UploadErrorMessageProps {
  error: UploadError;
  onRetry: () => void;
}

export default function UploadErrorMessage({ error, onRetry }: UploadErrorMessageProps) {
  const { t } = useTranslation();

  return (
    <ErrorMessage
      code={t(`chef.error_${error}_code`)}
      title={t(`chef.error_${error}_title`)}
      text={t(`chef.error_${error}_text`)}
      actions={
        <Button variant="primary" onClick={onRetry}>
          {t("chef.retry")}
        </Button>
      }
    />
  );
}

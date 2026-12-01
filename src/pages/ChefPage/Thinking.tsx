import ThinkingIndicator from "@/components/ThinkingIndicator";
import useTranslation from "@/hooks/useTranslation";
import { STEP_MS, STEPS } from "@/pages/ChefPage/constants";
import { useEffect, useState } from "react";

export default function Thinking() {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), STEP_MS);
    return () => clearTimeout(id);
  }, [step]);

  return (
    <ThinkingIndicator
      label={t("chef.thinking")}
      total={STEPS.length}
      current={step}
      detail={t(STEPS[step])}
    />
  );
}

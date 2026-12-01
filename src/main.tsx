import { MotionConfig } from "framer-motion";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/globals.css";
import { LanguageProvider } from "@/hooks/useTranslation";
import ChefPage from "@/pages/ChefPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <ChefPage />
      </LanguageProvider>
    </MotionConfig>
  </StrictMode>,
);

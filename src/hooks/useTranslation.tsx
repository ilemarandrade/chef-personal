import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import en from "../constants/traductions/en";
import es from "../constants/traductions/es";

export type Language = "en" | "es";

type Dictionary = { [key: string]: string | Dictionary };

const dictionaries: Record<Language, Dictionary> = { en, es };

const initialLanguage = (): Language => {
  const saved = localStorage.getItem("language");
  if (saved === "en" || saved === "es") return saved;
  return navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
};

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
} | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("language", language);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useTranslation needs a LanguageProvider");
  const { language, setLanguage } = context;

  const t = (key: string): string => {
    let node: string | Dictionary | undefined = dictionaries[language];
    for (const part of key.split(".")) {
      if (typeof node !== "object") return "";
      node = node[part];
    }
    return typeof node === "string" ? node : "";
  };

  return { t, language, setLanguage };
};

export default useTranslation;

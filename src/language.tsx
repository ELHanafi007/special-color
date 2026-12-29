"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const options = { en: "English", ar: "العربية", fr: "Français" };
type Language = keyof typeof options;
const Context = createContext<{
  lang: Language;
  change: (l: Language) => void;
}>({
  lang: "ar",
  change: () => {},
});

export function Languages({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("ar");
  useEffect(() => {
    const saved = localStorage.getItem("special-color-language");
    if (saved === "en" || saved === "fr") setLang(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  function change(next: Language) {
    setLang(next);
    localStorage.setItem("special-color-language", next);
  }
  return (
    <Context.Provider value={{ lang, change }}>{children}</Context.Provider>
  );
}

export function useText() {
  const { lang } = useContext(Context);
  return (en: string, ar: string, fr: string) => ({ en, ar, fr })[lang];
}

export function LanguagePicker() {
  const { lang, change } = useContext(Context);
  const t = useText();
  return (
    <label className="lang" dir="ltr">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <ellipse cx="12" cy="12" rx="4.5" ry="10" />
        <path d="M2 12h20" />
      </svg>
      {lang.toUpperCase()} <span>⌄</span>
      <select
        value={lang}
        aria-label={t("Language", "اللغة", "Langue")}
        onChange={(e) => change(e.target.value as Language)}
      >
        {Object.entries(options).map(([code, name]) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

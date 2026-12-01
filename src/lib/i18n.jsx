import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { ui } from "../data/ui";

const LanguageContext = createContext(null);
const SUPPORTED = ["en", "tr"];

function initialLang() {
  try {
    const saved = localStorage.getItem("lang");
    if (SUPPORTED.includes(saved)) return saved;
  } catch {
    /* storage unavailable */
  }
  return typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("tr") ? "tr" : "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  // tx: resolve a content value that is either a string or { en, tr }
  const tx = useCallback(
    (value) => {
      if (value == null) return "";
      if (typeof value === "string") return value;
      return value[lang] ?? value.en ?? "";
    },
    [lang],
  );

  // t: look up a UI string by key
  const t = useCallback((key) => tx(ui[key]) || key, [tx]);

  const value = useMemo(
    () => ({ lang, setLang, toggleLang: () => setLang((l) => (l === "en" ? "tr" : "en")), tx, t }),
    [lang, tx, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}

const MONTHS = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  tr: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
};

// "2025-08" → "Aug 2025", "2025" → "2025"
export function formatMonth(value, lang) {
  if (!value) return "";
  const [y, m] = String(value).split("-");
  if (!m) return y;
  return `${MONTHS[lang][Number(m) - 1]} ${y}`;
}

export function formatPeriod(period, lang) {
  if (!period) return "";
  const end = period.end ? formatMonth(period.end, lang) : lang === "tr" ? "Günümüz" : "Present";
  return `${formatMonth(period.start, lang)} — ${end}`;
}

export function formatDate(iso, lang) {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-US", { year: "numeric", month: "long", day: "numeric" });
}

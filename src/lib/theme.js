import { useCallback, useEffect, useState } from "react";

const isDark = () => document.documentElement.classList.contains("dark");

// The initial class is set by the inline script in index.html.
export function useTheme() {
  const [dark, setDark] = useState(isDark);

  useEffect(() => {
    // Follow OS changes only while the user hasn't picked a theme explicitly.
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => {
      let saved = null;
      try {
        saved = localStorage.getItem("theme");
      } catch {
        /* storage unavailable */
      }
      if (!saved) {
        document.documentElement.classList.toggle("dark", e.matches);
        setDark(e.matches);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    const next = !isDark();
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
    setDark(next);
    window.dispatchEvent(new CustomEvent("themechange", { detail: { dark: next } }));
  }, []);

  return { dark, toggle };
}

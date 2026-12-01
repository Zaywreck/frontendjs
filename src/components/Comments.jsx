import { useEffect, useRef } from "react";
import { useLang } from "../lib/i18n";

// Giscus stores comments in GitHub Discussions — no database needed.
// Configure via Vercel env vars (see README). If they're missing, comments are hidden.
const config = {
  repo: import.meta.env.VITE_GISCUS_REPO,
  repoId: import.meta.env.VITE_GISCUS_REPO_ID,
  category: import.meta.env.VITE_GISCUS_CATEGORY,
  categoryId: import.meta.env.VITE_GISCUS_CATEGORY_ID,
};

const commentsEnabled = Boolean(config.repo && config.repoId && config.category && config.categoryId);

const currentTheme = () => (document.documentElement.classList.contains("dark") ? "dark_dimmed" : "light");

export default function Comments({ slug }) {
  const ref = useRef(null);
  const { lang, t } = useLang();

  useEffect(() => {
    if (!commentsEnabled || !ref.current) return;
    const el = ref.current;
    el.innerHTML = "";
    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    Object.entries({
      "data-repo": config.repo,
      "data-repo-id": config.repoId,
      "data-category": config.category,
      "data-category-id": config.categoryId,
      "data-mapping": "specific",
      "data-term": `blog/${slug}`,
      "data-strict": "1",
      "data-reactions-enabled": "1",
      "data-emit-metadata": "0",
      "data-input-position": "top",
      "data-theme": currentTheme(),
      "data-lang": lang,
      "data-loading": "lazy",
    }).forEach(([k, v]) => script.setAttribute(k, v));
    el.appendChild(script);
  }, [slug, lang]);

  useEffect(() => {
    if (!commentsEnabled) return;
    const onTheme = () => {
      const frame = document.querySelector("iframe.giscus-frame");
      frame?.contentWindow?.postMessage({ giscus: { setConfig: { theme: currentTheme() } } }, "https://giscus.app");
    };
    window.addEventListener("themechange", onTheme);
    return () => window.removeEventListener("themechange", onTheme);
  }, []);

  if (!commentsEnabled) return null;

  return (
    <section className="mt-16 border-t border-zinc-200 pt-10 dark:border-zinc-800">
      <h2 className="mb-6 text-sm font-semibold uppercase tracking-[0.14em] text-zinc-900 dark:text-white">
        {t("blog.comments")}
      </h2>
      <div ref={ref} />
    </section>
  );
}

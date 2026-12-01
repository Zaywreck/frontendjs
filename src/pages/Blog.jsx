import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { allTags, posts } from "../lib/blog";
import { useLang } from "../lib/i18n";
import { usePageMeta } from "../lib/meta";
import PostList from "../components/PostList";

const normalize = (s) => s.toLocaleLowerCase("tr");

export default function Blog() {
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const activeTag = params.get("tag");
  usePageMeta(t("blog.title"), t("blog.subtitle"));

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return posts.filter((p) => {
      if (activeTag && !p.tags.includes(activeTag)) return false;
      if (!q) return true;
      return [p.title, p.summary, p.content, ...p.tags].some((f) => normalize(f).includes(q));
    });
  }, [query, activeTag]);

  const setTag = (tag) => setParams(tag ? { tag } : {}, { replace: true });

  const tagBtn = (active) =>
    `rounded-full px-3 py-1 text-xs font-medium transition-colors ${
      active
        ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
        : "border border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
    }`;

  return (
    <div className="container-page max-w-3xl pt-12 sm:pt-20">
      <header className="fade-in">
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">{t("blog.title")}</h1>
        <p className="mt-4 text-lg leading-relaxed">{t("blog.subtitle")}</p>
      </header>

      <div className="mt-10 space-y-4">
        <label className="relative block">
          <span className="sr-only">{t("blog.search")}</span>
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("blog.search")}
            className="w-full rounded-lg border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-white dark:focus:border-zinc-600"
          />
        </label>
        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setTag(null)} className={tagBtn(!activeTag)}>
              {t("blog.all")}
            </button>
            {allTags.map((tag) => (
              <button key={tag} type="button" onClick={() => setTag(tag)} className={tagBtn(activeTag === tag)}>
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-10">
        {filtered.length ? <PostList posts={filtered} /> : <p className="py-10 text-center text-zinc-500">{t("blog.empty")}</p>}
      </div>
    </div>
  );
}

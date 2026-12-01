import { Link } from "react-router-dom";
import { formatDate, useLang } from "../lib/i18n";

export default function PostList({ posts }) {
  const { lang, t } = useLang();
  return (
    <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link to={`/blog/${post.slug}`} className="group block py-6 first:pt-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500">
              <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
              <span aria-hidden>·</span>
              <span>
                {post.readingTime} {t("blog.minRead")}
              </span>
              {post.lang !== lang && (
                <span className="chip !py-0 font-mono uppercase">{post.lang}</span>
              )}
            </div>
            <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-accent-600 dark:text-white dark:group-hover:text-accent-400">
              {post.title}
            </h3>
            {post.summary && <p className="mt-1.5 line-clamp-2 text-[15px] leading-relaxed">{post.summary}</p>}
            {post.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span key={tag} className="chip">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}

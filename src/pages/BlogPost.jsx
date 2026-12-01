import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getPost, posts, renderMarkdown } from "../lib/blog";
import { formatDate, useLang } from "../lib/i18n";
import { usePageMeta } from "../lib/meta";
import Comments from "../components/Comments";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { slug } = useParams();
  const { lang, t } = useLang();
  const post = getPost(slug);
  const html = useMemo(() => (post ? renderMarkdown(post.content) : ""), [post]);
  usePageMeta(post?.title, post?.summary);

  if (!post) return <NotFound message={t("blog.notFound")} />;

  const index = posts.indexOf(post);
  const newer = posts[index - 1];
  const older = posts[index + 1];

  return (
    <article className="container-page max-w-3xl pt-10 sm:pt-16" lang={post.lang}>
      <Link
        to="/blog"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-white"
      >
        <ArrowLeft size={15} /> {t("blog.back")}
      </Link>

      <header className="fade-in mt-8 border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-500">
          <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
          <span aria-hidden>·</span>
          <span>
            {post.readingTime} {t("blog.minRead")}
          </span>
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">{post.title}</h1>
        {post.summary && <p className="mt-4 text-lg leading-relaxed">{post.summary}</p>}
        {post.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <Link key={tag} to={`/blog?tag=${encodeURIComponent(tag)}`} className="chip hover:text-zinc-900 dark:hover:text-white">
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </header>

      <div
        className="prose prose-zinc mt-10 max-w-none dark:prose-invert prose-headings:tracking-tight prose-a:decoration-zinc-300 prose-a:underline-offset-4 hover:prose-a:decoration-accent-500 prose-pre:rounded-xl prose-pre:border prose-pre:border-zinc-200 prose-pre:bg-zinc-50 prose-pre:text-zinc-800 prose-img:rounded-xl dark:prose-pre:border-zinc-800 dark:prose-pre:bg-zinc-900 dark:prose-pre:text-zinc-200 prose-headings:font-semibold prose-code:rounded prose-code:bg-zinc-100 prose-code:px-1 prose-code:py-0.5 prose-code:font-medium prose-code:before:content-none prose-code:after:content-none dark:prose-code:bg-zinc-800 [&_pre_code]:bg-transparent [&_pre_code]:p-0"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {(newer || older) && (
        <nav className="mt-16 grid gap-4 border-t border-zinc-200 pt-8 dark:border-zinc-800 sm:grid-cols-2">
          {older ? (
            <Link to={`/blog/${older.slug}`} className="card card-hover p-4">
              <span className="flex items-center gap-1 text-xs text-zinc-500">
                <ArrowLeft size={13} /> {t("blog.prev")}
              </span>
              <span className="mt-1 block font-medium text-zinc-900 dark:text-white">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link to={`/blog/${newer.slug}`} className="card card-hover p-4 text-right">
              <span className="flex items-center justify-end gap-1 text-xs text-zinc-500">
                {t("blog.next")} <ArrowRight size={13} />
              </span>
              <span className="mt-1 block font-medium text-zinc-900 dark:text-white">{newer.title}</span>
            </Link>
          )}
        </nav>
      )}

      <Comments slug={post.slug} />
    </article>
  );
}

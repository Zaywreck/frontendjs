// Generates public/sitemap.xml and public/rss.xml from content/blog/*.md.
// Runs automatically before `npm run build` (see "prebuild" in package.json).
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { normalizePost } from "../src/lib/frontmatter.js";

const SITE = "https://mertgulle.vercel.app";
const root = new URL("..", import.meta.url).pathname;
const blogDir = join(root, "content", "blog");

const escape = (s) =>
  String(s).replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]);

const files = (await readdir(blogDir)).filter((f) => f.endsWith(".md"));
const posts = (
  await Promise.all(files.map(async (f) => normalizePost(f, await readFile(join(blogDir, f), "utf8"))))
)
  .filter((p) => !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

const urls = [
  { loc: `${SITE}/`, lastmod: new Date().toISOString().slice(0, 10) },
  { loc: `${SITE}/blog`, lastmod: posts[0]?.date },
  ...posts.map((p) => ({ loc: `${SITE}/blog/${p.slug}`, lastmod: p.date })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`).join("\n")}
</urlset>
`;

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Mert Gülle — Blog</title>
    <link>${SITE}/blog</link>
    <description>Notes on machine learning, retrieval, research and the things I build.</description>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
${posts
  .map(
    (p) => `    <item>
      <title>${escape(p.title)}</title>
      <link>${SITE}/blog/${p.slug}</link>
      <guid>${SITE}/blog/${p.slug}</guid>
      <pubDate>${new Date(`${p.date}T09:00:00Z`).toUTCString()}</pubDate>
      <description>${escape(p.summary)}</description>
${p.tags.map((t) => `      <category>${escape(t)}</category>`).join("\n")}
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`;

await writeFile(join(root, "public", "sitemap.xml"), sitemap);
await writeFile(join(root, "public", "rss.xml"), rss);
console.log(`feeds: ${posts.length} post(s) → public/sitemap.xml, public/rss.xml`);

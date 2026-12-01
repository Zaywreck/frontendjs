import { Marked } from "marked";
import { normalizePost } from "./frontmatter";

// Every Markdown file in /content/blog is bundled at build time.
const files = import.meta.glob("/content/blog/*.md", { query: "?raw", import: "default", eager: true });

export const posts = Object.entries(files)
  .map(([path, source]) => normalizePost(path, source))
  .filter((post) => !post.draft || import.meta.env.DEV)
  .sort((a, b) => b.date.localeCompare(a.date));

export const allTags = [...new Set(posts.flatMap((p) => p.tags))].sort((a, b) => a.localeCompare(b));

export const getPost = (slug) => posts.find((p) => p.slug === slug);

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");

const marked = new Marked({
  gfm: true,
  renderer: {
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      const id = slugify(text);
      return `<h${depth} id="${id}">${text}</h${depth}>\n`;
    },
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href);
      const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      const titleAttr = title ? ` title="${title}"` : "";
      return `<a href="${href}"${titleAttr}${attrs}>${text}</a>`;
    },
  },
});

export const renderMarkdown = (content) => marked.parse(content);

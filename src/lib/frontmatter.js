// Minimal front-matter parser shared by the app (browser) and the feed script (Node).
// Supports `key: value`, quoted strings, booleans and inline arrays: `tags: [a, b]`.

const unquote = (s) => s.replace(/^(['"])(.*)\1$/, "$2");

function parseValue(raw) {
  const value = raw.trim();
  if (value.startsWith("[") && value.endsWith("]")) {
    return value
      .slice(1, -1)
      .split(",")
      .map((v) => unquote(v.trim()))
      .filter(Boolean);
  }
  if (value === "true") return true;
  if (value === "false") return false;
  return unquote(value);
}

export function parseFrontmatter(source) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
  if (!match) return { data: {}, content: source };

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1 || line.trim().startsWith("#")) continue;
    data[line.slice(0, idx).trim()] = parseValue(line.slice(idx + 1));
  }
  return { data, content: match[2] };
}

export function readingTime(text) {
  const words = text.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

// Turn a file path like "/content/blog/2025-05-12-faiss.md" into "faiss".
export function slugFromPath(path) {
  return path
    .split("/")
    .pop()
    .replace(/\.md$/, "")
    .replace(/^\d{4}-\d{2}-\d{2}-/, "");
}

export function normalizePost(path, source) {
  const { data, content } = parseFrontmatter(source);
  return {
    slug: data.slug || slugFromPath(path),
    title: data.title || "Untitled",
    date: data.date || "1970-01-01",
    summary: data.summary || "",
    tags: Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [],
    lang: data.lang || "en",
    draft: data.draft === true,
    readingTime: readingTime(content),
    content,
  };
}

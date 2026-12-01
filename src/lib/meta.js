import { useEffect } from "react";

const DEFAULT_TITLE = "Mert Gülle — IT Network & Technology Project Manager | AI Software Engineer";
const DEFAULT_DESCRIPTION =
  "Mert Gülle — IT network & technology project manager and AI software engineer at Türk Telekom; M.Sc. research on graph neural networks, neural architecture search and AI-based cybersecurity.";

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

// Keeps <title> and description in sync with the current page (SPA).
export function usePageMeta(title, description) {
  useEffect(() => {
    const fullTitle = title ? `${title} — Mert Gülle` : DEFAULT_TITLE;
    const desc = description || DEFAULT_DESCRIPTION;
    document.title = fullTitle;
    setMeta('meta[name="description"]', "content", desc);
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:description"]', "content", desc);
    setMeta('meta[property="og:url"]', "content", window.location.href);
  }, [title, description]);
}

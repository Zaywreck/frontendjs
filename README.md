# mertgulle.vercel.app

Personal portfolio and blog — React 19 + Vite + Tailwind CSS, deployed on Vercel.
No backend and no database: all content lives in this repository.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # also regenerates public/sitemap.xml and public/rss.xml
```

## Updating content

| What | Where |
| --- | --- |
| Experience, research, projects, skills, education | `src/data/profile.js` |
| Interface texts (menu, headings, buttons) | `src/data/ui.js` |
| CV (PDF) | `public/cv/Mert_Gulle_CV.pdf` |
| Profile photo | `public/profile.jpg` |

Every text field is either a plain string or `{ en: "...", tr: "..." }`.
The site picks Turkish for Turkish browsers and English otherwise; visitors can switch with the TR/EN button.

## Writing a blog post

1. Copy `content/TEMPLATE.md` to `content/blog/YYYY-MM-DD-short-title.md`.
2. Fill in the front matter (`title`, `date`, `summary`, `tags`, `lang`) and write Markdown.
3. Keep `draft: true` while writing — drafts only show up in `npm run dev`. Remove it to publish.
4. Commit and push; Vercel redeploys automatically.

The URL is the file name without the date: `content/blog/2025-05-12-faiss-semantic-retrieval.md` → `/blog/faiss-semantic-retrieval`.
Images go in `public/blog/` and are referenced as `/blog/image.png`.

## Comments (optional, free)

Comments use [Giscus](https://giscus.app), which stores them in GitHub Discussions.

1. Create a **public** repository (e.g. `Zaywreck/blog-comments`) and enable **Discussions** in its settings.
2. Install the Giscus GitHub App on that repository: https://github.com/apps/giscus
3. On https://giscus.app enter the repository, choose the "Announcements" category and copy the generated IDs.
4. In Vercel → Project → Settings → Environment Variables add:

   ```
   VITE_GISCUS_REPO=Zaywreck/blog-comments
   VITE_GISCUS_REPO_ID=...
   VITE_GISCUS_CATEGORY=Announcements
   VITE_GISCUS_CATEGORY_ID=...
   ```

5. Redeploy. Without these variables the comment section is simply hidden.

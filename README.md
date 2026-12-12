# bat-shit

A public library of business ideas: boring, brand new and completely bananas, each with why it might work, who it serves and how to start.

## How it works

- **Ideas** live in [`site/src/content/ideas/`](site/src/content/ideas), one Markdown file each.
- **Duet** researches and adds ideas daily, following [DUET_BRIEF.md](DUET_BRIEF.md).
- **The website** in [`site/`](site) is built with Astro and lists every idea with filters. On Vercel, set the project's Root Directory to `site`.

## Run the site locally

```bash
cd site
npm install
npm run dev
```

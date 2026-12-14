# bat-shit

Ron's ranked top 20 business ideas, each with a first-$100 kit, plus the full library of 116 at /library/.

## How it works

- **Ideas** live in [`site/src/content/ideas/`](site/src/content/ideas), one Markdown file each.
- **Duet** deepens one top-20 idea a day (no new ideas unless asked), following [DUET_BRIEF.md](DUET_BRIEF.md).
- **The top 20** are ideas with a `shortlist` field (rank, why, test status). Ron sets those.
- **The website** in [`site/`](site) is built with Astro and lists every idea with filters. On Vercel, set the project's Root Directory to `site`.

## Run the site locally

```bash
cd site
npm install
npm run dev
```

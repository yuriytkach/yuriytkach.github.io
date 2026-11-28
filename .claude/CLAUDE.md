# yuriytkach.com

Yuriy's personal site: home, experience (resume), stats, volunteering (fundraiser posts for
Ukrainian soldiers, many in English + Ukrainian pairs), contact, calendar.

Plain static HTML + one stylesheet (`assets/css/styles.css`). No framework, no npm.

## Deploy

GitHub Pages, custom domain from `CNAME`. **Every push to `master` goes live.** So:

- Work on a branch, preview locally, push / merge only after Yuriy has seen it.
- Pages runs Jekyll with default settings: files and folders starting with `.` are **not**
  published (that is why this file lives in `.claude/`), but any other file at the root is —
  including `*.md`. Never put notes, `PRODUCT.md`, `DESIGN.md` or reports at the root.

## Preview

```bash
python3 -m http.server 8081      # then open http://localhost:8081/
```

Check both phone (390px) and desktop widths, and both light and dark themes.

## How pages are made

- `tools/build.py` owns everything shared: `<head>`, header, footer, the volunteering list,
  post prev/next and EN/UK links, `sitemap.xml`, `robots.txt`. Run it after changing
  nav, `data/volunteer-posts.json`, or adding a post. Safe to run twice.
- Inside `<main>` of the hand-written pages is edited by hand; the script never touches it.
- Regions between `<!-- BUILD:name -->` markers are generated — edit the script, not the HTML.
- `tools/optimize_images.py` resizes photos and makes WebP copies. Run it after adding
  photos, then `build.py`.
- Details: `tools/README.md`.

## Adding a volunteering post

1. Make `volunteer/posts/<date-slug>/index.html` (copy a recent post).
2. Add photos under `assets/images/posts/`, run `optimize_images.py`.
3. Add an entry to `data/volunteer-posts.json` (newest first; `pair` links the EN/UK twin).
4. Run `build.py`, preview, commit.

## Design

- Fonts: Geologica (text), Literata (serif accents), IBM Plex Mono. Colors and sizes are CSS
  tokens at the top of `styles.css`, with dark-mode overrides.
- The `impeccable` design plugin is enabled for this project (`.claude/settings.json`).
  Use `/impeccable critique`, `/impeccable audit`, `/impeccable polish` etc. Its reports go to
  `.impeccable/` (hidden, not published).
- Keep the site personal and calm — no template look, no stock flourishes.

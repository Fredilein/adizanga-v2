# adizanga.ch

Plain static site — no build step, no dependencies.

```
.
├── index.html      # homepage (full viewport, no scroll)
├── projects.html   # project list
├── css/style.css   # all styles (light + dark via prefers-color-scheme)
├── js/main.js      # footer year, active nav link, theme toggle
└── favicon.svg
```

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or open `index.html` directly in a browser.

Note: internal links use clean URLs (`/`, `/projects`), which only Vercel
resolves to `*.html` (see `vercel.json`). With a plain file server use
`/projects.html`. For a local preview that behaves like production:

```bash
npx vercel dev
```

## Deploy (Vercel)

Plain static site — no build step. Import the repo and use:

| Setting | Value |
|---|---|
| Framework Preset | Other |
| Root Directory | `./` |
| Build Command | *(empty)* |
| Output Directory | *(empty → repo root)* |
| Install Command | *(empty)* |

`vercel.json` enables `cleanUrls` (`/projects` instead of `/projects.html`),
disables trailing slashes, and sets cache/security headers. `.vercelignore`
keeps `.delta/` and this README out of the upload.

CLI:

```bash
npx vercel        # preview
npx vercel --prod # production
```

## Customize

- **Name / tagline:** the `.home-content` block in `index.html`.
- **Blog:** `https://blog.adizanga.ch` — the `.nav-external` link in both pages.
- **GitHub / LinkedIn:** the `.icon-link` anchors in both pages.
- **Projects:** duplicate one `<li class="project">` row in `projects.html`.
- **Colors / spacing:** the `:root` tokens at the top of `css/style.css`.

## Theme toggle

The moon/sun button in the nav switches between light and dark and saves the
choice in `localStorage` under the key `theme`. Precedence:

1. explicit choice (`<html data-theme="light"|"dark">`, restored by the inline
   script in `<head>` before first paint — no flash)
2. OS/browser `prefers-color-scheme`
3. light

To go back to following the OS, remove the key:

```js
localStorage.removeItem("theme");
```

## Notes

- The homepage locks to `100dvh` and hides overflow, so it never scrolls.
- Projects are rows separated by rules, not cards in a grid.
- Colors follow the OS light/dark preference automatically, with a nav toggle
  to override it.

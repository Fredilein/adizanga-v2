# adizanga.dev

Plain static site — no build step, no dependencies.

```
.
├── index.html      # homepage (full viewport, no scroll)
├── projects.html   # project grid
├── css/style.css   # all styles (light + dark via prefers-color-scheme)
├── js/main.js      # footer year + active nav link
└── favicon.svg
```

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` directly in a browser.

## Customize

- **Links / name / tagline:** `index.html` and the header block of `projects.html`.
- **Blog:** `https://blog.adizanga.dev` — also in `.nav-external` links.
- **GitHub / LinkedIn:** the `.icon-link` anchors in both pages.
- **Projects:** duplicate an `<article class="project-card">` block in `projects.html`.
- **Colors / spacing:** the `:root` tokens at the top of `css/style.css`.

- **Colors / spacing:** the `:root` tokens at the top of `css/style.css`.

## Theme toggle

The moon/sun button in the nav switches between light and dark and saves the
choice in `localStorage` under the key `theme`. Precedence:

1. explicit choice (`<html data-theme="light"|"dark">`, restored by the inline
   script in `<head>` before first paint — no flash)
2. OS/browser `prefers-color-scheme`
3. light

To go back to following the OS, remove the `theme` key:

```js
localStorage.removeItem("theme");
```

## Notes

- The homepage locks to `100dvh` and hides overflow, so it never scrolls.
- The nav is sticky and blurred on the projects page, flat on the homepage.
- Colors follow the OS light/dark preference automatically, with a nav toggle
  to override it.

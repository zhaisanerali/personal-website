# Zhaisan Yerali — Personal Portfolio

A multi-page personal portfolio website for Zhaisan Yerali, a second-year Computer Engineering and Software (ВТиПО) student at Kazakh-British Technical University (KBTU).

Built with **plain HTML, CSS and vanilla JavaScript** — no frameworks, no build step, no backend, no database, no external scripts or tracking. Deployable by uploading the static files to any free static host (GitHub Pages, Netlify, Cloudflare Pages, etc.).

## Languages

The site is fully trilingual: **Kazakh (kk), Russian (ru), English (en)**. English is the default.

- Translations live in `locales/kk.json`, `locales/ru.json`, `locales/en.json`.
- Text is applied via `data-i18n` (and `data-i18n-aria` for `aria-label`s) attributes by the shared `js/i18n.js`.
- Page `<title>`, `<meta name="description">` and `<html lang>` switch with the language.
- The selected language is kept in the `?lang=` URL parameter and in `localStorage` (access wrapped in try/catch).
- A `KK | RU | EN` selector is in the header of every page; switching keeps the user on the same page.

## Structure

```
.
├── index.html          # Home: intro, short about, featured projects, contact teaser
├── education.html      # KBTU (ВТиПО, 2nd year) and Aliya Moldagulova school
├── subjects.html       # Completed subjects, one short sentence each, no grades
├── projects.html       # Diary app (Angular), Smart Campus checker (React/TS/Vitest)
├── about.html          # Hobbies (reading, dancing), achievements, future plans
├── contact.html        # Email (mailto) + GitHub links, privacy statement
├── 404.html            # Custom not-found page
├── css/
│   └── style.css       # Single stylesheet (design system, responsive, reduced motion)
├── js/
│   ├── i18n.js         # Language loading and switching
│   └── main.js         # Mobile menu, fade-in on scroll
└── locales/
    ├── kk.json
    ├── ru.json
    └── en.json
```

All pages share the same header (brand, navigation, language selector) and footer markup. Icons are inline SVG only; the avatar is initials (ZY) — no photos or external image files.

## How to run

Open `index.html` in a browser, or serve the folder locally, e.g.:

```
python3 -m http.server 8080
```

then visit `http://localhost:8080`. Serving over HTTP is recommended because translations are fetched from `locales/`.

## How to deploy

Upload the whole folder (keep the directory structure) to any static hosting:

- **GitHub Pages:** push to a repository, enable Pages on the main branch.
- **Netlify / Cloudflare Pages:** drag-and-drop the folder or connect the repository.

No build command or environment variables are needed.

## Quality notes

- Semantic HTML5, headings in order, skip-to-content link, visible focus styles.
- Responsive from 320px to 1920px; accessible hamburger menu with `aria-expanded`.
- Subtle fade-in on scroll and hover effects; all motion is disabled under `prefers-reduced-motion`.
- UTF-8 everywhere; correct Kazakh Cyrillic letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і).
- No tracking, no cookies (except the language preference in the browser), no secrets.

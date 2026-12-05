# AGENTS.md — Project Guide

## Scope

Static multi-page personal portfolio for Zhaisan Yerali (KBTU student, ВТиПО). Plain HTML, CSS and vanilla JavaScript only. No frameworks, no build step, no backend, no database, no external scripts, no tracking, no secrets. Content must stay limited to the facts provided: education (KBTU ВТиПО 2nd year, Aliya Moldagulova school), completed subjects (no grades), two GitHub-linked projects, hobbies (reading, dancing), school olympiads, future plans (full-stack with Angular and Django), email + GitHub contact, and the privacy statement. Never invent awards, data or placeholder text.

## File structure

- `index.html`, `education.html`, `subjects.html`, `projects.html`, `about.html`, `contact.html`, `404.html` — pages with identical shared header/footer markup.
- `css/style.css` — the only stylesheet: CSS custom properties design system, responsive (320–1920px), `prefers-reduced-motion` support.
- `js/i18n.js` — language detection (URL `?lang=` then `localStorage`), fetching `locales/<lang>.json`, applying `data-i18n` / `data-i18n-aria`, updating `<title>`, `<meta name="description">`, `<html lang>`.
- `js/main.js` — hamburger menu (keyboard accessible, `aria-expanded`, Escape closes, outside click closes) and fade-in on scroll (IntersectionObserver, disabled under reduced motion).
- `locales/kk.json`, `locales/ru.json`, `locales/en.json` — complete translations, UTF-8, correct Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і).
- `README.md` — project description, structure, run and deploy instructions.

## Conventions

- Every page: `<!DOCTYPE html>`, `<html lang="en">` (updated by JS), UTF-8 charset, viewport meta, title + description, skip link, semantic landmarks (`header`, `nav`, `main id="main"`, `footer`), headings in order.
- Links to GitHub use `target="_blank" rel="noopener noreferrer"`.
- All translatable text carries `data-i18n="key"`; icon-only/landmark labels use `data-i18n-aria="key"`.
- Default English text is written directly inside elements; translations replace it on load.
- Icons: inline SVG only; avatar: initials "ZY" (no photos, no external image files).
- Colors: calm green/teal palette, WCAG AA contrast; focus styles via `:focus-visible`.
- Animations: subtle only; everything respects `prefers-reduced-motion`.
- Keep CSS in `css/style.css` and JS in `js/`; no unused code; no external requests.

## How to add a language

1. Create `locales/<code>.json` as a full copy of `locales/en.json`, translated (do not leave English keys untranslated).
2. Add the language code to the `SUPPORTED` array in `js/i18n.js`.
3. Add a button `<button type="button" data-lang="<code>" aria-pressed="false">CODE</button>` (with a `|` separator) to the `.lang-switch` group in every HTML page.

## Acceptance criteria

- All 7 pages open and navigate correctly; active page is marked with `aria-current="page"`.
- Language switcher works on every page, keeps the user on the same page, updates URL (`?lang=`), `localStorage`, `<title>`, meta description and `<html lang>`.
- Kazakh and Russian translations are complete and use correct Cyrillic/Kazakh characters.
- Layout is usable from 320px to 1920px; hamburger menu works on mobile and is keyboard accessible with correct `aria-expanded`.
- Works when opened from a static host or a local HTTP server; no build step required.
- 404.html handles missing pages; no grades, no fake content, no tracking.

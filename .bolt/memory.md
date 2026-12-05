# Project memory

## Product intent & audience

- Static multi-page personal portfolio for Zhaisan Yerali, second-year Computer Engineering and Software (ВТиПО) student at KBTU (previously Aliya Moldagulova school); tagline: aspiring IT specialist.
- Audience: recruiters, university staff, general visitors. Content is strictly limited to user-supplied facts — no grades, no invented achievements, no placeholder text.
- Deployable as plain static files to free hosts; no frameworks, backend, database, or build step.

## Brand personality & voice

- Modest, truthful, professional; understated rather than boastful (e.g., school olympiad participation described plainly).
- Calm, clean, personal tone; student-learning framing (Angular diary app = learning project; Smart Campus checker = university assignment).
- Links to GitHub (https://github.com/zhaisanerali) open in new tabs with `rel="noopener noreferrer"`.

## Visual design & UX direction

- Clean, modern, minimal; calm palette with WCAG AA contrast (assistant settled on a calm green palette).
- Initials avatar "ZY" instead of photos; inline SVG icons only — no external image files.
- Responsive 320–1920px; accessible hamburger menu on mobile (keyboard operable, `aria-expanded`).
- Subtle animations only: fade-in on scroll, hover effects; must respect `prefers-reduced-motion`.
- Accessibility: semantic HTML5, heading order, skip-to-content link, visible focus styles, meaningful page titles.
- Structure: shared header (with KK | RU | EN selector) / footer across pages; custom 404 page.

## Decisions, constraints & rationale

- Vanilla HTML/CSS/JS only; CSS in `css/style.css`, JS in `js/` (`js/i18n.js`), translations in `locales/{en,kk,ru}.json` with `data-i18n` attributes.
- i18n: `<html lang>`, page `<title>`, and meta description all localized (titles/meta use direct `data-i18n` attributes — a `page.title`/`page.meta` key structure was tried and abandoned).
- Default language: English; language state kept in `?lang=` URL param and localStorage (try/catch wrapped); switching language preserves the current page.
- All Kazakh translations hand-written with correct special letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і); UTF-8 everywhere.
- Projects link only to the GitHub profile; contact page is email (mailto zhaisanerali@gmail.com) + GitHub only — no form, phone, or address.
- Privacy statement: no data collection, no cookies except language preference, no publication of phone/address/grades/documents.
- Docs included: README.md (run/deploy) and AGENTS.md (scope, structure, conventions, adding a language, acceptance criteria).
- Quality bar: no unused code, no external scripts, no tracking, no secrets.
- Verification approach: locale files checked key-for-key across languages; titles/meta localization confirmed.

## Open questions & assumptions

- Assumed exact heading text and per-subject one-sentence descriptions; user may want to review wording of subject blurbs and Kazakh/Russian translations.
- Whether a shared header/footer should eventually be injected via JS to avoid markup duplication (currently duplicated in each HTML file).
- Domain/host choice left open (any free static host works).
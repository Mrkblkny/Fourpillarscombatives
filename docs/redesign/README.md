# 2026 website and members area redesign

Owner request: December 5, 2026 (project thread "Redesign the full website and
members area"). Mockups are the visual reference; the existing site is the
source of truth for content, prices and functionality.

- [FUNCTIONALITY_INVENTORY.md](FUNCTIONALITY_INVENTORY.md): the "before"
  record of every page, feature, role, endpoint and integration.
- [PHOTO_SHOT_LIST.md](PHOTO_SHOT_LIST.md): photos needed, mapped to slots.

## Phase 1 (this branch): public site design system
- One stylesheet, `assets/fpc-design.css`, for all 11 pages, with dark and
  light token sets and a "follow device" default.
- `assets/theme.js`: Light / Dark / Follow device selector in the header,
  stored in `localStorage["fpc-theme"]`, which the Online Training app on the
  same domain can read later.
- Homepage restructured to the mockup; every previous homepage section is kept.
- Photos: owner-supplied images in `assets/photos/` (WebP, responsive sizes).
  Alt text describes the action only; it never claims the people are real
  students or that the setting is the Four Pillars training location.

## Not changed
HTML content, URLs, anchors, redirects, structured data, metadata, the contact
form and Formspree endpoint, `site.js` behavior, the visitor assistant logic,
the Worker, headers and prices.

## Rollback
Before release: close the pull request (nothing is live).
After release: revert the merge commit on `main` (`git revert -m 1 <merge>`),
which redeploys the previous design through the normal deploy workflow. The
old stylesheets come back with the revert.

## Phase 2 (owner approved the palette and direction on December 5, 2026)
- Pricing, Contact and About heroes gain an "at a glance" card built only
  from facts already on each page. Seminars and Programs get photo heroes.
- Internal links use → instead of ↗ (↗ suggests leaving the site).
- Online Training Academy: same tokens, theme key and selector (separate PR in
  that repository).
- [PRESERVATION_REPORT.md](PRESERVATION_REPORT.md): before/after
  functionality report, test results, open items and rollback.

## Still open
- Optional Taverton companion apps section: waiting for the owner's app
  names, status (released or coming soon), one-line descriptions and links.
- Photos still needed (see the shot list): awareness, emergency medical,
  seminar group, online training, instructor portrait.

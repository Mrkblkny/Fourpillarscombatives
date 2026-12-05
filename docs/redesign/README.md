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

## Next phases
1. Owner sign-off on the direction (homepage in both themes).
2. Inner page layouts closer to the mockups (pricing cards, curriculum list,
   seminar topics, contact layout), using more photos as they arrive.
3. Online Training Academy repository: apply the same tokens and theme key to
   the public sales page, dashboard, training library, lesson view, account,
   community hub and admin, following the members-area mockup.
4. Full verification, screenshots of every screen in both themes on phone and
   desktop, and the before/after functionality report.

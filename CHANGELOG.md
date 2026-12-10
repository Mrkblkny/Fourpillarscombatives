# Changelog

Notable changes to the Four Pillars Combatives main website. Dates are when the
change was merged. Older history is in the git log.

## Unreleased
- **Maintenance, Dec 10, 2026:** verified the site after the Kitchen Pal GitHub
  build link was removed from the shared Cloudflare account (no impact). The
  live homepage audit now checks the redesigned community wording. One labelled
  contact-form test was sent with the owner's approval. Report:
  project files `audit/2026-12-10-kitchen-pal-disconnect-verification.md`.
- **Group membership prices changed (owner, Dec 5, 2026):** 12-month $65/month,
  6-month $75/month, month-to-month $85/month, with savings lines, the household
  discount minimum ($65) and the visitor assistant updated to match.
- Homepage: the member-dashboard illustration is replaced by a real training
  photo; Awareness curriculum card has a photo; Emergency Medical shows a
  drawn cross until a first-aid photo is supplied. Visitor assistant styles
  and site.js get new cache versions so the new colors reach every browser.
- **2026 redesign, phase 1 (branch `claude/project-thread-myl3mt`, not yet
  approved or released).** New shared design system `assets/fpc-design.css`
  replaces `styles.css`, `tactical.css`, `marketing.css`, `site-refresh.css`,
  `facebook-header.css` and the inline page styles. Dark and light themes plus
  a Light / Dark / Follow device selector (`assets/theme.js`, saved as
  `fpc-theme` in localStorage). Homepage rebuilt to the owner's mockup:
  photographic hero, mission band, four pillar photo cards, training options
  with the class schedule card, community preview, five curriculum photo cards.
  Photo headers on Group Classes, Women's Self-Defense, Private Lessons,
  Personal Training and Curriculum. Owner-supplied photos optimized to WebP in
  `assets/photos/`. Visitor assistant recolored to the new palette. No page,
  URL, anchor, price, form, script hook or structured data was removed. See
  `docs/redesign/`.
- **Redesign phase 2 (same branch, not yet released).** Owner approved the
  palette. Pricing, Contact and About heroes add an "at a glance" card using
  only facts already on each page; Seminars and Programs get photo heroes;
  internal links use →. Stylesheet version `20261205-inner`.
- Recorded owner decision: seminar pricing stays "contact for pricing".

## 2026-12-03 (#34)
- Added structured data (WebPage and BreadcrumbList) to About, Contact, Group
  Classes, Pricing, Programs and Curriculum pages, so all 11 pages now have
  structured data. The site audit now parses every page's structured data.
- Added project documentation: `AGENTS.md`, `ROADMAP.md`,
  `DEVELOPMENT_CHECKLIST.md`, `SEO_STRATEGY.md`, this changelog, and the owner's
  master plan in `docs/master-plan/`.

## 2026-12-03
- Updated About page instructor wording (#33).

## 2026-11-22
- Refined instructor biography and experience wording on About and homepage.
- Improved homepage trust signals, verified reviews and inquiry paths.

## 2026-11-11
- Sent the GA4 `generate_lead` event only after a confirmed contact form
  submission; added privacy-conscious referral source on inquiries.
- Shortened search titles and descriptions across pages.

## 2026-11-10
- Improved contrast, readable font sizes, homepage hierarchy and mobile layout.
- Responsive homepage logo sizing.

## 2026-11-08
- Website audit and deployment workflow; see
  `docs/website-audit-2026-11-08.md`.

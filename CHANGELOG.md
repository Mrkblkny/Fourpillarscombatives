# Changelog

Notable changes to the Four Pillars Combatives main website. Dates are when the
change was merged. Older history is in the git log.

## Unreleased
- Documentation: retrospective audit of all work since December 5, 2026
  (`docs/audit/2026-12-10-retrospective-audit.md`) and the durable
  `docs/MASTER_TASK_REGISTER.md`. Stale "not yet released" notes corrected,
  and the redesign inventory's business facts updated to the current prices.

## 2026-12-05 (#36, #37; Academy repo #94)
Released on the owner's "Go live" approval, December 5, 2026.
- **Redesign (#36).** New shared design system `assets/fpc-design.css`
  replaces `styles.css`, `tactical.css`, `marketing.css`, `site-refresh.css`,
  `facebook-header.css` and the inline page styles. Dark and light themes plus
  a Light / Dark / Follow device selector (`assets/theme.js`, saved as
  `fpc-theme` in localStorage, shared with `/online-training/`). Owner-approved
  palette (black and steel, muted gold buttons, deep red only for thin lines
  and small labels, olive only on the mission banner). Homepage rebuilt to the
  owner's mockup: photographic hero, mission band, four pillar photo cards,
  training options with the class schedule card, community preview, five
  curriculum photo cards. Photo headers on Group Classes, Women's
  Self-Defense, Private Lessons, Personal Training, Curriculum, Seminars and
  Programs; "at a glance" cards on Pricing, Contact and About using only facts
  already on each page. Free intro buttons read "Request Free Intro Lesson".
  No page, URL, anchor, price, form, script hook or structured data was
  removed. See `docs/redesign/`.
- **Group membership prices changed (owner, #37):** 12-month $65/month,
  6-month $75/month, month-to-month $85/month (previously $75/$85/$95), with
  savings lines, the household discount minimum ($65, confirmed by the owner)
  and the visitor assistant updated to match.
- Homepage community preview uses a real training photo; Awareness curriculum
  card has a photo; Emergency Medical shows a drawn cross until a first-aid
  photo is supplied. Visitor assistant styles and site.js got new cache
  versions so the new colors reach every browser.
- Companion apps section left out; the owner said the apps are not public yet.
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
